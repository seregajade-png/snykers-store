import type { Core } from '@strapi/strapi';
import crypto from 'crypto';

const REQUIRED_FIELDS = ['customer_name', 'customer_phone', 'delivery_type', 'items'] as const;

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async submit(ctx) {
    const body = ctx.request.body;

    // Honeypot check — silent success if filled
    if (body._hp) {
      ctx.send({ success: true, order_number: 0 });
      return;
    }

    // Validate required fields
    for (const field of REQUIRED_FIELDS) {
      if (!body[field]) {
        return ctx.badRequest(`Missing required field: ${field}`);
      }
    }

    // Validate items array
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return ctx.badRequest('Items must be a non-empty array');
    }

    if (body.items.length > 20) {
      return ctx.badRequest('Maximum 20 items per order');
    }

    // Validate phone format (basic)
    const phone = String(body.customer_phone).replace(/\D/g, '');
    if (phone.length < 10 || phone.length > 12) {
      return ctx.badRequest('Invalid phone number');
    }

    // Calculate total from items
    const total = body.items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + (item.price || 0) * (item.quantity || 1),
      0
    );

    // Generate order number (auto-increment based on count)
    const count = await strapi.documents('api::order.order').count({});
    const orderNumber = 10000 + count + 1;

    // Hash IP for analytics (no raw IP storage)
    const ipSalt = process.env.IP_HASH_SALT || 'default-salt';
    const clientIp = ctx.request.ip || 'unknown';
    const ipHash = crypto
      .createHash('sha256')
      .update(clientIp + ipSalt)
      .digest('hex');

    // Create order in database
    const order = await strapi.documents('api::order.order').create({
      data: {
        order_number: orderNumber,
        status: 'new',
        customer_name: body.customer_name,
        customer_phone: body.customer_phone,
        customer_email: body.customer_email || null,
        delivery_type: body.delivery_type,
        delivery_address: body.delivery_address || null,
        delivery_date: body.delivery_date || null,
        comment: body.comment || null,
        items: body.items,
        total,
        ip_hash: ipHash,
      },
    });

    // Send Telegram notification (async, don't block response)
    try {
      await strapi
        .service('api::order.telegram')
        ?.sendOrderNotification(order);
    } catch (err) {
      strapi.log.error('Failed to send Telegram notification:', err);
    }

    ctx.send({
      success: true,
      order_number: orderNumber,
    });
  },
});
