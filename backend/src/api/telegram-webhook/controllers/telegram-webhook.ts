import type { Core } from '@strapi/strapi';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * POST /api/telegram/webhook
   * Handles Telegram inline button callbacks for order management
   */
  async handle(ctx) {
    const { callback_query } = ctx.request.body;

    if (!callback_query) {
      ctx.send({ ok: true });
      return;
    }

    const data = callback_query.data as string;
    const from = callback_query.from;
    const managerName = [from.first_name, from.last_name]
      .filter(Boolean)
      .join(' ');

    // Parse callback data: "order_accept:documentId"
    const [action, orderDocumentId] = data.split(':');

    if (!orderDocumentId) {
      ctx.send({ ok: true });
      return;
    }

    const statusMap: Record<string, string> = {
      order_accept: 'contacted',
      order_callback: 'new', // keep as new, just notify
      order_cancel: 'cancelled',
    };

    const newStatus = statusMap[action];
    if (!newStatus) {
      ctx.send({ ok: true });
      return;
    }

    try {
      await strapi
        .service('api::order.telegram')
        .updateOrderStatus(orderDocumentId, newStatus, managerName);

      // Answer callback query to remove loading state
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      if (botToken) {
        const statusLabels: Record<string, string> = {
          order_accept: '✅ Заявка принята',
          order_callback: '📞 Напоминание установлено',
          order_cancel: '❌ Заявка отменена',
        };

        await fetch(
          `https://api.telegram.org/bot${botToken}/answerCallbackQuery`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              callback_query_id: callback_query.id,
              text: statusLabels[action] || 'OK',
            }),
          }
        );
      }
    } catch (err) {
      strapi.log.error('Telegram webhook error:', err);
    }

    ctx.send({ ok: true });
  },
});
