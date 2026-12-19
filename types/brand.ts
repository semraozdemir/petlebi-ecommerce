export interface Brand {
  slug: string
  name: string
  logo: string | null
  color: string
  textColor: string
  popular: boolean
  count: number
  origin: string
}

export interface Campaign {
  id: string
  category: string
  badge: string
  title: string
  desc: string
  expiry: string
  to: string
  accent: string
  bg: string
}

export interface HeroSlide {
  id: string | number
  title?: string
  alt?: string
  subtitle?: string
  badge?: string
  image: string
  mobileImage?: string
  to: string
  bg?: string
}

export interface FeaturedBanner {
  id?: string | number
  title?: string
  alt?: string
  subtitle?: string
  image: string
  to: string
  bg?: string
}

export interface InstallmentBank {
  name: string
  color: string
  rates: number[]
}
