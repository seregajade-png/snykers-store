import type { Product, ColorVariant, Size } from '../types'
import type { ApiProduct } from './api'
import { getImageUrl, getImageUrls } from './api'

/**
 * Convert Strapi ApiProduct to frontend Product type
 */
export function mapApiProduct(p: ApiProduct): Product {
  const colors: ColorVariant[] = (p.color_variants || []).map((cv) => ({
    name: cv.color,
    hex: cv.hex,
    images: cv.images || [],
  }))

  const sizes: Size[] = (p.attributes_data || [])
    .filter((a: any) => a.key === 'size')
    .map((a: any) => ({
      ru: a.value || '',
      eu: a.eu || '',
      us: a.us || '',
      inStock: a.in_stock !== false,
    }))

  const images = getImageUrls(p.images)
  if (images.length === 0) images.push('/images/placeholder-shoe.png')

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    brand: p.brand?.name || '',
    model: p.model?.name || '',
    price: p.price,
    oldPrice: p.old_price || undefined,
    images,
    colors,
    sizes,
    badge: p.badge === 'none' ? undefined : p.badge,
    description: p.description || undefined,
    category: p.category?.slug || '',
  }
}
