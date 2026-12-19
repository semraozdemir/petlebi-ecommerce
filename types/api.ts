import type { Brand, Campaign, FeaturedBanner, HeroSlide, InstallmentBank } from './brand'
import type {
  BrandFacet,
  CategoryBreadcrumb,
  CategoryFaqData,
  CategoryMeta,
  CategoryNode,
  FilterGroup,
  FilterOption,
  LiveCategoryRecord,
  MainNavItem,
  RelatedCategoryTile
} from './category'
import type { Product } from './product'
import type { AdoptionListing, BlogPost, BreedGuideItem, CorporatePageContent, HelpFaqItem, QaItem } from './review'

export interface ApiErrorPayload {
  code: string
  message: string
  status: number
}

export interface ApiResponse<T> {
  ok: boolean
  data: T
  error?: ApiErrorPayload
  meta?: PaginationMeta
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface HomePagePayload {
  heroSlides: HeroSlide[]
  featuredBanners: FeaturedBanner[]
  quickCategories: RelatedCategoryTile[]
  sections: {
    selectedForYou: Product[]
    didYouMean: Product[]
    petlebiTrust: Product[]
    bestSellers: Product[]
  }
  popularBrands: Brand[]
}

export interface CategoryListingPayload {
  slug: string
  title: string
  totalCount: number
  breadcrumbs: CategoryBreadcrumb[]
  sidebarTree: CategoryNode[]
  relatedTiles: RelatedCategoryTile[]
  brandStrip: Array<{ slug: string; name: string; logo: string }>
  availableBrands: BrandFacet[]
  priceOptions: string[]
  weightOptions: string[]
  showWeightFilter: boolean
  colorOptions: FilterOption[]
  extraFilterGroups: FilterGroup[]
  faqTitles: string[]
  liveFaqData: CategoryFaqData | null
  seoHtml: string
  products: Product[]
  allCategoryProducts: Product[]
  pagination: PaginationMeta
}

export interface ProductDetailPayload {
  product: Product
  relatedProducts: Product[]
  installmentBanks: InstallmentBank[]
}

export interface BrandDetailPayload {
  brand: Brand
  products: Product[]
  pagination: PaginationMeta
}

export interface SearchSuggestionsPayload {
  popularCategories: Array<{ label: string; to: string }>
  popularBrands: Array<{ label: string; slug: string; to: string }>
  featuredProducts: Product[]
  matches: Product[]
}

export interface CategoriesIndexPayload {
  mainNavItems: MainNavItem[]
  categoryMeta: Record<string, CategoryMeta>
  allCategorySlugs: string[]
  quickCategories: RelatedCategoryTile[]
  footerPopularCategories: Array<{ label: string; to: string }>
  liveCategories: Record<string, LiveCategoryRecord>
}

export interface CommunityPayload {
  adoptionListings: AdoptionListing[]
  blogPosts: BlogPost[]
  qaItems: QaItem[]
  breedsGuide: BreedGuideItem[]
  helpFaqs: HelpFaqItem[]
  corporatePages: Record<string, CorporatePageContent>
  campaigns: Campaign[]
}
