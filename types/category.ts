export interface CategoryChild {
  name: string
  slug: string
}

export interface SubCategoryGroup {
  name: string
  slug: string
  count: number
  children: CategoryChild[]
  related?: CategoryChild[]
}

export interface NavGridCard {
  name: string
  subtitle: string
  to: string
  accent: string
  bg: string
  icon: string
}

export interface MainNavItem {
  id: string
  label: string
  slug: string
  to: string
  badge?: string
  count?: number
  hasMegaMenu: boolean
  subcategories?: SubCategoryGroup[]
  gridCards?: NavGridCard[]
}

export interface CategoryMeta {
  title: string
  parent: string | null
  petType: string | null
  count: number
}

export interface CategoryNode {
  name: string
  slug: string
  count: number | null
  level: number
  isChild?: boolean
}

export interface CategoryBreadcrumb {
  label: string
  to?: string
}

export interface RelatedCategoryTile {
  id?: string | number
  title: string
  to: string
  image: string
}

export interface FilterOption {
  id: string
  label: string
  count?: number | null
  hex?: string
}

export interface FilterGroup {
  id: string
  title: string
  options: FilterOption[]
}

export interface BrandFacet {
  slug: string
  name: string
  count: number | null
  logo?: string
}

export interface FaqRankedBrand {
  name: string
  slug: string
}

export interface FaqRankedProduct {
  slug: string
  title: string
  brand: string
  image: string
  price: number
  oldPrice: number
  cartDiscountPercent: number
  rating: number
  reviewCount: number
}

export interface CategoryFaqData {
  brands: FaqRankedBrand[]
  bestSellers: FaqRankedProduct[]
  mostViewed: FaqRankedProduct[]
  minPrice: number
  maxPrice: number
  cheapest: FaqRankedProduct[]
  mostExpensive: FaqRankedProduct[]
}

export interface LiveCategoryRecord {
  slug: string
  h1: string
  totalCount: number
  breadcrumbs: CategoryBreadcrumb[]
  tree: CategoryNode[]
  relCards: RelatedCategoryTile[]
  brandStrip: Array<{ slug: string; name: string; logo: string }>
  brands: BrandFacet[]
  priceOptions: string[]
  weightOptions: string[]
  hasWeightFilter: boolean
  colorOptions: FilterOption[]
  extraFilters: FilterGroup[]
  faqTitles: string[]
  liveFaqData: CategoryFaqData | null
  seoHtml: string
  productSlugs: string[]
}

export interface FilterState {
  brands: string[]
  colors: string[]
  sizes: string[]
  dogBreedSizes: string[]
  bedTypes: string[]
  extraAttrs: string[]
  minPrice: string | number
  maxPrice: string | number
  pricePreset: string
  weights: string[]
  keyword: string
  minRating: number
}

export type SortOptionValue =
  | 'recommended'
  | 'price-asc'
  | 'price-desc'
  | 'weight-asc'
  | 'weight-desc'
  | 'reviews-desc'
  | 'popular'
