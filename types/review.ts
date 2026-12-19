export interface AdoptionListing {
  id: string | number
  name: string
  petType?: string
  species: string
  type?: string
  breed?: string
  city: string
  age: string
  gender?: string
  vaccinated?: boolean
  story: string
  image: string
  urgent?: boolean
}

export interface BlogPost {
  id: string | number
  slug?: string
  title: string
  category: string
  readTime: string
  summary: string
  excerpt?: string
  content?: string
  image: string
  date?: string
}

export interface QaItem {
  id: string | number
  category?: string
  question: string
  bestAnswer?: string
  answer?: string
  author: string
  repliedBy?: string
  avatar?: string
  viewsCount?: number
  petType?: string
  date?: string
  answersCount?: number
}

export interface BreedGuideItem {
  name: string
  type: string
  lifeSpan: string
  traits: string
  dietNote: string
}

export interface HelpFaqItem {
  q: string
  a: string
}

export interface CorporatePageContent {
  slug?: string
  title: string
  subtitle: string
  body: string[]
}

export interface UserReviewRecord {
  id: string
  userId?: string
  productId: number
  productSlug: string
  productTitle: string
  productImage: string
  author: string
  rating: number
  text: string
  hasPhoto: boolean
  helpful: number
  date: string
}
