export default {
  routes: [
    {
      method: 'POST',
      path: '/orders/submit',
      handler: 'custom-order.submit',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
