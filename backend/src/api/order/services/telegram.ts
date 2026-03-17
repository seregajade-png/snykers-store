import type { Core } from '@strapi/strapi';

interface OrderItem {
  name: string;
  brand: string;
  color: string;
  size_ru: string;
  size_eu: string;
  quantity: number;
  price: number;
}

interface OrderData {
  order_number: number;
  customer_name: string;
  customer_phone: string;
  delivery_type: string;
  delivery_address?: string;
  delivery_date?: string;
  comment?: string;
  items: OrderItem[];
  total: number;
  documentId: string;
}

const DELIVERY_LABELS: Record<string, string> = {
  moscow_free: 'Москва (бесплатно, в пределах МКАД)',
  moscow_paid: 'За МКАД (от 1000 руб.)',
  russia: 'Россия (СДЭК)',
};

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function buildOrderMessage(order: OrderData): string {
  const itemsText = order.items
    .map(
      (item, i) =>
        `${i + 1}. ${item.brand} ${item.name} | Размер ${item.size_eu ? `${item.size_eu} EU` : item.size_ru + ' RU'} | Цвет: ${item.color} | ${item.quantity} пара | ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n');

  let message = `🔔 Новая заявка #${order.order_number}\n\n`;
  message += `🛒 Состав заказа:\n${itemsText}\n\n`;
  message += `💰 Итого: ${formatPrice(order.total)}\n\n`;
  message += `👤 ${order.customer_name}\n`;
  message += `📱 ${order.customer_phone}\n`;
  message += `🚚 ${DELIVERY_LABELS[order.delivery_type] || order.delivery_type}\n`;

  if (order.delivery_address) {
    message += `🏠 ${order.delivery_address}\n`;
  }
  if (order.delivery_date) {
    message += `📅 ${order.delivery_date}\n`;
  }
  if (order.comment) {
    message += `💬 ${order.comment}\n`;
  }

  return message;
}

function buildInlineKeyboard(orderDocumentId: string) {
  return {
    inline_keyboard: [
      [
        { text: '✅ Принять', callback_data: `order_accept:${orderDocumentId}` },
        { text: '📞 Перезвонить', callback_data: `order_callback:${orderDocumentId}` },
      ],
      [
        { text: '❌ Отменить', callback_data: `order_cancel:${orderDocumentId}` },
      ],
    ],
  };
}

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async sendOrderNotification(order: OrderData) {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      strapi.log.warn('Telegram credentials not configured, skipping notification');
      return;
    }

    const message = buildOrderMessage(order);
    const replyMarkup = buildInlineKeyboard(order.documentId);

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
        reply_markup: replyMarkup,
      }),
    });

    const result = (await response.json()) as {
      ok: boolean;
      result?: { message_id: number };
    };

    if (result.ok && result.result?.message_id) {
      // Save telegram message ID for status updates
      await strapi.documents('api::order.order').update({
        documentId: order.documentId,
        data: {
          telegram_msg_id: String(result.result.message_id),
        } as any,
      });
    } else {
      strapi.log.error('Telegram API error:', result);
    }
  },

  async updateOrderStatus(
    orderDocumentId: string,
    status: string,
    managerName?: string
  ) {
    const order = await strapi.documents('api::order.order').update({
      documentId: orderDocumentId,
      data: {
        status,
        ...(managerName ? { manager_name: managerName } : {}),
      } as any,
    });

    // Update Telegram message if possible
    if (order.telegram_msg_id) {
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;
      if (!botToken || !chatId) return;

      const statusLabels: Record<string, string> = {
        contacted: '📞 Связались с клиентом',
        confirmed: '✅ Подтверждён',
        delivered: '📦 Доставлен',
        cancelled: '❌ Отменён',
      };

      const statusText = statusLabels[status] || status;
      const suffix = managerName ? ` (${managerName})` : '';

      await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `Заявка #${order.order_number}: ${statusText}${suffix}`,
            reply_to_message_id: parseInt(order.telegram_msg_id),
          }),
        }
      );
    }

    return order;
  },
});
