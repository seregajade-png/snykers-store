import type { Core } from '@strapi/strapi';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async check(ctx) {
    const status: Record<string, unknown> = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      uptime: process.uptime(),
    };

    // Check database connectivity
    try {
      await strapi.documents('api::category.category').count({});
      status.database = 'connected';
    } catch {
      status.database = 'error';
      status.status = 'degraded';
    }

    ctx.send(status);
  },
});
