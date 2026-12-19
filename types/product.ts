export type PetType = 'kedi' | 'kopek' | 'akvaryum' | 'kus' | 'kemirgen'

export interface ProductVariant {
  label: string
  slug: string
  price: number
}

export interface ProductGift {
  id: string
  title: string
  value: number
  image: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface BreedStat {
  breed: string
  percent: number
}

export interface ProductFaq {
  q: string
  a: string
}

export interface ProductReview {
  id: number | string
  author: string
  date: string
  rating: number
  hasPhoto: boolean
  text: string
  helpful: number
  productSlug?: string
  productTitle?: string
  userId?: string
}

export interface Product {
  id: number
  slug: string
  brand: string
  brandSlug: string
  title: string
  shortSub?: string
  petType: PetType
  categorySlug: string
  subCategorySlug: string
  categoryPath?: string[]
  weightKg: number
  weightLabel?: string
  price: number
  oldPrice: number
  cartDiscountPercent: number
  unitPriceText?: string
  paraPuan?: number
  rating: number
  reviewCount: number
  photoReviewCount?: number
  hasPhotoReviews?: boolean
  skt?: string
  sku?: string
  barcode?: string
  origin?: string
  packType?: string
  accent?: string
  badges: string[]
  features?: string[]
  giftCount?: number
  promoNote?: string
  lowestPriceNote?: string
  categoryRankText?: string
  gifts?: ProductGift[]
  variants?: ProductVariant[]
  breedStats?: BreedStat[]
  description?: string
  analysisReport?: ProductSpec[]
  ingredients?: string
  aiFaqs?: ProductFaq[]
  reviews?: ProductReview[]
  images: string[]
  image: string
  bedType?: string
  dogBreedSizes?: string[]
  size?: string
  colors?: string[]
}
