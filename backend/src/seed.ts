/**
 * Seed script for SNYKERS store
 * Run via: npm run strapi console, then: await require('./src/seed').default(strapi)
 * Or integrate into bootstrap lifecycle
 */

interface SeedBrand {
  name: string;
  slug: string;
  models: { name: string; slug: string }[];
}

interface SeedProduct {
  name: string;
  slug: string;
  brand_slug: string;
  model_slug: string;
  price: number;
  old_price?: number;
  badge: 'none' | 'new' | 'hit' | 'last_size';
  description: string;
  is_featured: boolean;
  color_variants: {
    color: string;
    hex: string;
    slug_suffix: string;
    images: string[];
  }[];
  attributes_data: {
    key: string;
    label: string;
    value: string;
    eu?: string;
    us?: string;
    hex?: string;
    in_stock: boolean;
  }[];
  tags: string[];
}

const CATEGORY_SHOES = {
  name: 'Обувь',
  slug: 'shoes',
  attribute_schema: [
    {
      key: 'color',
      label: 'Цвет',
      type: 'color_swatch',
      required: true,
      options: [],
    },
    {
      key: 'size',
      label: 'Размер',
      type: 'size_button',
      required: true,
      systems: ['RU', 'EU', 'US'],
      options: [],
    },
  ],
};

const BRANDS: SeedBrand[] = [
  {
    name: 'Nike',
    slug: 'nike',
    models: [
      { name: 'Air Force 1', slug: 'air-force-1' },
      { name: 'Dunk Low', slug: 'dunk-low' },
      { name: 'Air Jordan 1', slug: 'air-jordan-1' },
    ],
  },
  {
    name: 'Adidas',
    slug: 'adidas',
    models: [
      { name: 'Samba OG', slug: 'samba-og' },
      { name: 'Gazelle', slug: 'gazelle' },
      { name: 'Campus', slug: 'campus' },
    ],
  },
  {
    name: 'New Balance',
    slug: 'new-balance',
    models: [
      { name: '530', slug: '530' },
      { name: '574', slug: '574' },
      { name: '2002R', slug: '2002r' },
    ],
  },
  {
    name: 'Balenciaga',
    slug: 'balenciaga',
    models: [
      { name: 'Track', slug: 'track' },
      { name: 'Triple S', slug: 'triple-s' },
    ],
  },
  {
    name: 'Golden Goose',
    slug: 'golden-goose',
    models: [
      { name: 'Super-Star', slug: 'super-star' },
      { name: 'Ball Star', slug: 'ball-star' },
    ],
  },
];

function generateSizes(available: number[]) {
  const allSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
  return allSizes.map((ru) => ({
    key: 'size',
    label: 'Размер',
    value: String(ru),
    eu: String(ru + 1),
    us: String(ru - 31),
    in_stock: available.includes(ru),
  }));
}

const PRODUCTS: SeedProduct[] = [
  {
    name: 'Samba OG "Black"',
    slug: 'adidas-samba-og-black',
    brand_slug: 'adidas',
    model_slug: 'samba-og',
    price: 14990,
    old_price: 17990,
    badge: 'hit',
    description:
      'Легендарные кроссовки Adidas Samba OG в классическом черном исполнении. Кожаный верх, фирменная подошва из каучука и три полоски — неизменные атрибуты стиля.',
    is_featured: true,
    color_variants: [
      { color: 'Black', hex: '#1a1a1a', slug_suffix: 'black', images: [] },
      { color: 'White', hex: '#ffffff', slug_suffix: 'white', images: [] },
      { color: 'Green', hex: '#2d6a4f', slug_suffix: 'green', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Black', hex: '#1a1a1a', in_stock: true },
      ...generateSizes([36, 37, 38, 39, 40, 41, 42, 43, 44]),
    ],
    tags: ['samba', 'adidas', 'black', 'кроссовки', 'классика'],
  },
  {
    name: 'Gazelle Indoor "Blue"',
    slug: 'adidas-gazelle-indoor-blue',
    brand_slug: 'adidas',
    model_slug: 'gazelle',
    price: 13490,
    badge: 'new',
    description:
      'Adidas Gazelle Indoor — культовая модель, вдохновлённая гандбольными кроссовками 70-х. Замшевый верх и контрастные три полоски.',
    is_featured: false,
    color_variants: [
      { color: 'Blue', hex: '#1d3557', slug_suffix: 'blue', images: [] },
      { color: 'Red', hex: '#c1121f', slug_suffix: 'red', images: [] },
      { color: 'Beige', hex: '#d4a373', slug_suffix: 'beige', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Blue', hex: '#1d3557', in_stock: true },
      ...generateSizes([37, 38, 39, 40, 41, 42, 43]),
    ],
    tags: ['gazelle', 'adidas', 'blue', 'замша'],
  },
  {
    name: 'Air Force 1 Low "White"',
    slug: 'nike-air-force-1-low-white',
    brand_slug: 'nike',
    model_slug: 'air-force-1',
    price: 12990,
    badge: 'hit',
    description:
      'Nike Air Force 1 — икона уличной культуры с 1982 года. Полностью белая расцветка, кожаный верх и технология Air в подошве.',
    is_featured: true,
    color_variants: [
      { color: 'White', hex: '#ffffff', slug_suffix: 'white', images: [] },
      { color: 'Black', hex: '#1a1a1a', slug_suffix: 'black', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'White', hex: '#ffffff', in_stock: true },
      ...generateSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
    ],
    tags: ['air force', 'nike', 'white', 'классика', 'кожа'],
  },
  {
    name: 'Dunk Low "Panda"',
    slug: 'nike-dunk-low-panda',
    brand_slug: 'nike',
    model_slug: 'dunk-low',
    price: 14490,
    old_price: 16990,
    badge: 'none',
    description:
      'Nike Dunk Low в культовой расцветке «Панда» — чёрно-белая классика, которая подходит к любому образу.',
    is_featured: false,
    color_variants: [
      { color: 'Black/White', hex: '#1a1a1a', slug_suffix: 'panda', images: [] },
      { color: 'Grey Fog', hex: '#9e9e9e', slug_suffix: 'grey', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Black/White', hex: '#1a1a1a', in_stock: true },
      ...generateSizes([36, 37, 38, 40, 41, 42, 43, 44]),
    ],
    tags: ['dunk', 'nike', 'panda', 'чёрно-белые'],
  },
  {
    name: 'Air Jordan 1 Retro High OG "Chicago"',
    slug: 'nike-air-jordan-1-retro-high-og-chicago',
    brand_slug: 'nike',
    model_slug: 'air-jordan-1',
    price: 24990,
    badge: 'new',
    description:
      'Air Jordan 1 в легендарной расцветке «Чикаго» — модель, с которой началась история бренда Jordan.',
    is_featured: true,
    color_variants: [
      { color: 'Chicago', hex: '#c1121f', slug_suffix: 'chicago', images: [] },
      { color: 'Royal Blue', hex: '#023e8a', slug_suffix: 'royal', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Chicago', hex: '#c1121f', in_stock: true },
      ...generateSizes([39, 40, 41, 42, 43, 44, 45]),
    ],
    tags: ['jordan', 'nike', 'chicago', 'high', 'retro'],
  },
  {
    name: '530 "Silver Navy"',
    slug: 'new-balance-530-silver-navy',
    brand_slug: 'new-balance',
    model_slug: '530',
    price: 11990,
    badge: 'hit',
    description:
      'New Balance 530 — беговая классика 90-х в современном прочтении. Сетчатый верх с синтетическими накладками и технология ABZORB.',
    is_featured: true,
    color_variants: [
      { color: 'Silver Navy', hex: '#c0c0c0', slug_suffix: 'silver', images: [] },
      { color: 'White Silver', hex: '#e8e8e8', slug_suffix: 'white', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Silver Navy', hex: '#c0c0c0', in_stock: true },
      ...generateSizes([36, 37, 38, 39, 40, 41, 42, 43]),
    ],
    tags: ['530', 'new balance', 'silver', 'беговые'],
  },
  {
    name: '574 "Grey Day"',
    slug: 'new-balance-574-grey-day',
    brand_slug: 'new-balance',
    model_slug: '574',
    price: 10990,
    badge: 'none',
    description:
      'New Balance 574 — самая узнаваемая модель бренда. Замшевый верх в культовом сером цвете, технология ENCAP для комфорта.',
    is_featured: false,
    color_variants: [
      { color: 'Grey', hex: '#808080', slug_suffix: 'grey', images: [] },
      { color: 'Navy', hex: '#1d3557', slug_suffix: 'navy', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Grey', hex: '#808080', in_stock: true },
      ...generateSizes([37, 38, 39, 40, 41, 42, 43, 44, 45]),
    ],
    tags: ['574', 'new balance', 'grey', 'замша'],
  },
  {
    name: '2002R "Rain Cloud"',
    slug: 'new-balance-2002r-rain-cloud',
    brand_slug: 'new-balance',
    model_slug: '2002r',
    price: 16990,
    old_price: 19990,
    badge: 'new',
    description:
      'New Balance 2002R — премиальная модель с подошвой N-ergy и верхом из замши и сетки.',
    is_featured: false,
    color_variants: [
      { color: 'Rain Cloud', hex: '#b0b0b0', slug_suffix: 'rain-cloud', images: [] },
      { color: 'Black', hex: '#2b2b2b', slug_suffix: 'black', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Rain Cloud', hex: '#b0b0b0', in_stock: true },
      ...generateSizes([38, 39, 40, 41, 42, 43, 44]),
    ],
    tags: ['2002r', 'new balance', 'premium'],
  },
  {
    name: 'Triple S "Black"',
    slug: 'balenciaga-triple-s-black',
    brand_slug: 'balenciaga',
    model_slug: 'triple-s',
    price: 34990,
    badge: 'last_size',
    description:
      'Balenciaga Triple S — кроссовки, определившие тренд на массивную подошву. Тройная конструкция из трёх разных подошв.',
    is_featured: true,
    color_variants: [
      { color: 'Black', hex: '#1a1a1a', slug_suffix: 'black', images: [] },
      { color: 'White', hex: '#ffffff', slug_suffix: 'white', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Black', hex: '#1a1a1a', in_stock: true },
      ...generateSizes([39, 40, 41, 42, 43, 44]),
    ],
    tags: ['triple s', 'balenciaga', 'массивные', 'luxury'],
  },
  {
    name: 'Track Trainer "White"',
    slug: 'balenciaga-track-trainer-white',
    brand_slug: 'balenciaga',
    model_slug: 'track',
    price: 29990,
    badge: 'none',
    description:
      'Balenciaga Track — технологичные кроссовки с многослойной конструкцией из 176 деталей.',
    is_featured: false,
    color_variants: [
      { color: 'White', hex: '#ffffff', slug_suffix: 'white', images: [] },
      { color: 'Black/Orange', hex: '#1a1a1a', slug_suffix: 'black-orange', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'White', hex: '#ffffff', in_stock: true },
      ...generateSizes([39, 40, 41, 42, 43]),
    ],
    tags: ['track', 'balenciaga', 'технологичные'],
  },
  {
    name: 'Super-Star "White/Black"',
    slug: 'golden-goose-super-star-white-black',
    brand_slug: 'golden-goose',
    model_slug: 'super-star',
    price: 32990,
    badge: 'none',
    description:
      'Golden Goose Super-Star — итальянские кроссовки ручной работы с фирменным эффектом потёртости.',
    is_featured: false,
    color_variants: [
      { color: 'White/Black Star', hex: '#ffffff', slug_suffix: 'white-black', images: [] },
      { color: 'White/Silver', hex: '#e0e0e0', slug_suffix: 'white-silver', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'White/Black Star', hex: '#ffffff', in_stock: true },
      ...generateSizes([36, 37, 38, 39, 40, 41, 42]),
    ],
    tags: ['super star', 'golden goose', 'ручная работа', 'итальянские'],
  },
  {
    name: 'Campus 00s "Dark Green"',
    slug: 'adidas-campus-00s-dark-green',
    brand_slug: 'adidas',
    model_slug: 'campus',
    price: 12490,
    old_price: 14990,
    badge: 'new',
    description:
      'Adidas Campus 00s — переосмысление классики в духе 2000-х. Замшевый верх, толстый язычок и культовые три полоски.',
    is_featured: false,
    color_variants: [
      { color: 'Dark Green', hex: '#2d6a4f', slug_suffix: 'green', images: [] },
      { color: 'Core Black', hex: '#1a1a1a', slug_suffix: 'black', images: [] },
    ],
    attributes_data: [
      { key: 'color', label: 'Цвет', value: 'Dark Green', hex: '#2d6a4f', in_stock: true },
      ...generateSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
    ],
    tags: ['campus', 'adidas', 'green', 'замша', '2000s'],
  },
];

const SITE_CONFIG = {
  phone: '+7 (999) 999-99-99',
  whatsapp: '79991234567',
  telegram: '@snykers_support',
  instagram: 'https://instagram.com/snykers',
  address: 'г. Москва, ул. Щипок, 18с1',
  working_hours: 'Пн-Пт 10:00–20:00, Сб-Вс 11:00–19:00',
  delivery_moscow_free:
    'Бесплатная доставка по Москве в пределах МКАД. Доставка осуществляется собственными курьерами в день заказа (при оформлении до 15:00) или на следующий день.',
  delivery_moscow_paid:
    'Доставка за МКАД — от 1000 ₽. Стоимость рассчитывается индивидуально в зависимости от расстояния.',
  delivery_russia:
    'Доставка по России осуществляется курьерской службой СДЭК. Срок доставки: 3-7 рабочих дней. Стоимость рассчитывается при оформлении заказа.',
  returns_policy:
    'Возврат и обмен товара надлежащего качества возможен в течение 7 дней с момента получения заказа. Товар должен быть в оригинальной упаковке, без следов носки.',
};

export default async function seed(strapi: any) {
  strapi.log.info('🌱 Starting database seed...');

  // 1. Create category
  const existingCategories = await strapi
    .documents('api::category.category')
    .findMany({ filters: { slug: { $eq: 'shoes' } } });

  let shoesCategory;
  if (existingCategories.length === 0) {
    shoesCategory = await strapi.documents('api::category.category').create({
      data: {
        name: CATEGORY_SHOES.name,
        slug: CATEGORY_SHOES.slug,
        attribute_schema: CATEGORY_SHOES.attribute_schema,
        is_active: true,
        sort_order: 0,
      },
    });
    strapi.log.info('✅ Category "Обувь" created');
  } else {
    shoesCategory = existingCategories[0];
    strapi.log.info('⏭ Category "Обувь" already exists');
  }

  // 2. Create brands and models
  const brandMap = new Map<string, any>();
  const modelMap = new Map<string, any>();

  for (const brandData of BRANDS) {
    const existing = await strapi
      .documents('api::brand.brand')
      .findMany({ filters: { slug: { $eq: brandData.slug } } });

    let brand;
    if (existing.length === 0) {
      brand = await strapi.documents('api::brand.brand').create({
        data: {
          name: brandData.name,
          slug: brandData.slug,
          is_active: true,
          sort_order: BRANDS.indexOf(brandData),
        },
      });
      strapi.log.info(`✅ Brand "${brandData.name}" created`);
    } else {
      brand = existing[0];
      strapi.log.info(`⏭ Brand "${brandData.name}" already exists`);
    }
    brandMap.set(brandData.slug, brand);

    // Create models for this brand
    for (const modelData of brandData.models) {
      const existingModel = await strapi
        .documents('api::model.model')
        .findMany({ filters: { slug: { $eq: modelData.slug } } });

      let model;
      if (existingModel.length === 0) {
        model = await strapi.documents('api::model.model').create({
          data: {
            name: modelData.name,
            slug: modelData.slug,
            brand: { documentId: brand.documentId },
            is_active: true,
            sort_order: brandData.models.indexOf(modelData),
          },
        });
        strapi.log.info(`  ✅ Model "${modelData.name}" created`);
      } else {
        model = existingModel[0];
        strapi.log.info(`  ⏭ Model "${modelData.name}" already exists`);
      }
      modelMap.set(modelData.slug, model);
    }
  }

  // 3. Create products
  for (const productData of PRODUCTS) {
    const existing = await strapi
      .documents('api::product.product')
      .findMany({ filters: { slug: { $eq: productData.slug } } });

    if (existing.length > 0) {
      strapi.log.info(`⏭ Product "${productData.name}" already exists`);
      continue;
    }

    const brand = brandMap.get(productData.brand_slug);
    const model = modelMap.get(productData.model_slug);

    await strapi.documents('api::product.product').create({
      data: {
        name: productData.name,
        slug: productData.slug,
        category: { documentId: shoesCategory.documentId },
        brand: brand ? { documentId: brand.documentId } : undefined,
        model: model ? { documentId: model.documentId } : undefined,
        price: productData.price,
        old_price: productData.old_price || null,
        badge: productData.badge,
        description: productData.description,
        is_active: true,
        is_featured: productData.is_featured,
        color_variants: productData.color_variants,
        attributes_data: productData.attributes_data,
        tags: productData.tags,
        sort_order: PRODUCTS.indexOf(productData),
        views_count: 0,
      },
    });
    strapi.log.info(`✅ Product "${productData.name}" created`);
  }

  // 4. Create site config
  const existingConfig = await strapi
    .documents('api::site-config.site-config')
    .findFirst({});

  if (!existingConfig) {
    await strapi.documents('api::site-config.site-config').create({
      data: SITE_CONFIG,
    });
    strapi.log.info('✅ Site config created');
  } else {
    strapi.log.info('⏭ Site config already exists');
  }

  strapi.log.info('🌱 Seed completed!');
}
