export default {
  routes: [
    {
      method: 'GET',
      path: '/products/:slug/related',
      handler: 'custom-product.findRelated',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/products/:slug/view',
      handler: 'custom-product.incrementView',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/catalog/filters',
      handler: 'custom-product.getFilters',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/search',
      handler: 'custom-product.search',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
