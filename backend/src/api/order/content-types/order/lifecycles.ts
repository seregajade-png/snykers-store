export default {
  async afterCreate(event) {
    const { result } = event;
    // Telegram notification is handled in the custom controller
    // This lifecycle can be used for additional side effects
    strapi.log.info(`Order #${result.order_number} created`);
  },

  async afterUpdate(event) {
    const { result, params } = event;
    // Log status changes
    if (params.data?.status) {
      strapi.log.info(
        `Order #${result.order_number} status changed to: ${params.data.status}`
      );
    }
  },
};
