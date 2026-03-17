import type { Core } from '@strapi/strapi';
import seed from './seed';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Run seed only if DB is empty (first start)
    const productCount = await strapi.documents('api::product.product').count({});
    if (productCount === 0) {
      await seed(strapi);
    }
  },
};
