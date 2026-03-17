import type { Core } from '@strapi/strapi';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * GET /api/products/:slug/related
   * Returns related products (same brand + category, excluding current)
   */
  async findRelated(ctx) {
    const { slug } = ctx.params;
    const limit = parseInt(ctx.query.limit as string) || 8;

    // Find the current product
    const products = await strapi.documents('api::product.product').findMany({
      filters: { slug: { $eq: slug }, is_active: { $eq: true } },
      populate: ['brand', 'category'],
      limit: 1,
    });

    const product = products[0];
    if (!product) {
      return ctx.notFound('Product not found');
    }

    // Find related products: same brand or same category
    const related = await strapi.documents('api::product.product').findMany({
      filters: {
        $and: [
          { slug: { $ne: slug } },
          { is_active: { $eq: true } },
          {
            $or: [
              { brand: { id: { $eq: product.brand?.id } } },
              { category: { id: { $eq: product.category?.id } } },
            ],
          },
        ],
      },
      populate: ['images', 'brand', 'category'],
      limit,
      sort: [{ sort_order: 'asc' }, { createdAt: 'desc' }],
    });

    ctx.send({ data: related });
  },

  /**
   * POST /api/products/:slug/view
   * Increment view count (debounced per IP)
   */
  async incrementView(ctx) {
    const { slug } = ctx.params;

    const products = await strapi.documents('api::product.product').findMany({
      filters: { slug: { $eq: slug }, is_active: { $eq: true } },
      limit: 1,
    });

    const product = products[0];
    if (!product) {
      return ctx.notFound('Product not found');
    }

    // Simple increment (Redis-based debounce can be added later)
    await strapi.documents('api::product.product').update({
      documentId: product.documentId,
      data: {
        views_count: ((product as any).views_count || 0) + 1,
      } as any,
    });

    ctx.send({ success: true });
  },

  /**
   * GET /api/catalog/filters
   * Returns available filter values for the current selection
   */
  async getFilters(ctx) {
    const { category, brand } = ctx.query;

    const filters: Record<string, unknown> = {
      is_active: { $eq: true },
    };

    if (category) {
      filters.category = { slug: { $eq: category } };
    }
    if (brand) {
      filters.brand = { slug: { $eq: brand } };
    }

    const products = await strapi.documents('api::product.product').findMany({
      filters,
      populate: ['brand', 'category'],
      limit: 1000,
    });

    // Extract unique brands
    const brands = [
      ...new Map(
        products
          .filter((p) => p.brand)
          .map((p) => [p.brand!.id, { id: p.brand!.id, name: (p.brand as any).name, slug: (p.brand as any).slug }])
      ).values(),
    ];

    // Extract unique categories
    const categories = [
      ...new Map(
        products
          .filter((p) => p.category)
          .map((p) => [p.category!.id, { id: p.category!.id, name: (p.category as any).name, slug: (p.category as any).slug }])
      ).values(),
    ];

    // Extract price range
    const prices = products.map((p) => p.price);
    const priceRange = {
      min: prices.length > 0 ? Math.min(...prices) : 0,
      max: prices.length > 0 ? Math.max(...prices) : 0,
    };

    // Extract sizes and colors from attributes_data
    const sizes = new Set<string>();
    const colors = new Set<string>();

    for (const product of products) {
      const attrs = product.attributes_data as Array<{ key: string; value: string }> | null;
      if (Array.isArray(attrs)) {
        for (const attr of attrs) {
          if (attr.key === 'size' && attr.value) sizes.add(attr.value);
          if (attr.key === 'color' && attr.value) colors.add(attr.value);
        }
      }
    }

    ctx.send({
      data: {
        brands,
        categories,
        priceRange,
        sizes: [...sizes].sort((a, b) => Number(a) - Number(b)),
        colors: [...colors].sort(),
        total: products.length,
      },
    });
  },

  /**
   * GET /api/search?q=query&limit=24&page=1
   * Server-side search with ILIKE
   */
  async search(ctx) {
    const q = (ctx.query.q as string || '').trim();
    const limit = Math.min(parseInt(ctx.query.limit as string) || 24, 100);
    const page = Math.max(parseInt(ctx.query.page as string) || 1, 1);
    const offset = (page - 1) * limit;

    if (!q || q.length < 2) {
      return ctx.send({ data: { products: [], brands: [], total: 0 } });
    }

    // Search products by name containing query
    const products = await strapi.documents('api::product.product').findMany({
      filters: {
        $and: [
          { is_active: { $eq: true } },
          {
            $or: [
              { name: { $containsi: q } },
              { seo_title: { $containsi: q } },
            ],
          },
        ],
      },
      populate: ['images', 'brand', 'category'],
      limit,
      start: offset,
      sort: [{ views_count: 'desc' }],
    });

    // Search brands
    const brands = await strapi.documents('api::brand.brand').findMany({
      filters: {
        $and: [
          { is_active: { $eq: true } },
          { name: { $containsi: q } },
        ],
      },
      populate: ['logo'],
      limit: 5,
    });

    // Count total products matching
    const total = await strapi.documents('api::product.product').count({
      filters: {
        $and: [
          { is_active: { $eq: true } },
          {
            $or: [
              { name: { $containsi: q } },
              { seo_title: { $containsi: q } },
            ],
          },
        ],
      },
    });

    ctx.send({
      data: {
        products,
        brands,
        total,
        page,
        pageCount: Math.ceil(total / limit),
      },
    });
  },
});
