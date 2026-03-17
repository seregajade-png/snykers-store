export interface Product {
  id: number
  name: string
  slug: string
  brand: string
  model: string
  price: number
  oldPrice?: number
  images: string[]
  colors: ColorVariant[]
  sizes: Size[]
  badge?: 'new' | 'hit' | 'last_size'
  description?: string
  category: string
}

export interface ColorVariant {
  name: string
  hex: string
  images: string[]
}

export interface Size {
  ru: string
  eu: string
  us: string
  inStock: boolean
}

export interface Brand {
  id: number
  name: string
  slug: string
  logo: string
  models: Model[]
}

export interface Model {
  id: number
  name: string
  slug: string
}

export interface CartItem {
  id: number
  slug: string
  name: string
  brand: string
  image: string
  price: number
  color: string
  sizeRu: string
  sizeEu: string
  quantity: number
  addedAt: string
}

export interface WishlistItem {
  id: number
  slug: string
  name: string
  brand: string
  image: string
  price: number
  colors: ColorVariant[]
}
