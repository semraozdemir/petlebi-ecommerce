import type {
  ApiResponse,
  Brand,
  BrandDetailPayload,
  CategoryListingPayload,
  HomePagePayload,
  PaginationMeta,
  Product,
  ProductDetailPayload,
  SearchSuggestionsPayload,
  SortOptionValue
} from '~/types'

export interface ProductSearchQuery {
  q?: string
  sort?: SortOptionValue
  page?: number
  limit?: number
  brands?: string[]
  minPrice?: string | number
  maxPrice?: string | number
  minRating?: number
}

export function useProducts() {
  const config = useRuntimeConfig()
  const apiBase = String(config.public.apiBase || 'http://localhost:3001/api')

  async function fetchHome(): Promise<HomePagePayload> {
    const res = await $fetch<ApiResponse<HomePagePayload>>(`${apiBase}/home`)
    if (!res.ok || !res.data) throw new Error(res.error?.message || 'Ana sayfa verisi yüklenemedi')
    return res.data
  }

  async function fetchCategoryListing(
    slug: string,
    query: Record<string, string | number | undefined> = {}
  ): Promise<CategoryListingPayload> {
    const res = await $fetch<ApiResponse<CategoryListingPayload>>(`${apiBase}/categories/${slug}`, {
      query
    })
    if (!res.ok || !res.data) throw new Error(res.error?.message || 'Kategori bulunamadı')
    return res.data
  }

  async function fetchProductDetail(slug: string): Promise<ProductDetailPayload> {
    const res = await $fetch<ApiResponse<ProductDetailPayload>>(`${apiBase}/products/${slug}`)
    if (!res.ok || !res.data) throw new Error(res.error?.message || 'Ürün bulunamadı')
    return res.data
  }

  async function fetchSearchProducts(
    params: ProductSearchQuery
  ): Promise<{ products: Product[]; meta: PaginationMeta }> {
    const res = await $fetch<ApiResponse<Product[]>>(`${apiBase}/search`, {
      query: {
        q: params.q || '',
        sort: params.sort || 'recommended',
        page: params.page || 1,
        limit: params.limit || 31,
        brands: params.brands?.length ? params.brands.join(',') : undefined,
        minPrice: params.minPrice !== '' ? params.minPrice : undefined,
        maxPrice: params.maxPrice !== '' ? params.maxPrice : undefined,
        minRating: params.minRating || undefined
      }
    })
    return {
      products: res.data || [],
      meta: res.meta || { page: 1, limit: 31, total: 0, totalPages: 1 }
    }
  }

  async function fetchSearchSuggestions(q = ''): Promise<SearchSuggestionsPayload> {
    const res = await $fetch<ApiResponse<SearchSuggestionsPayload>>(`${apiBase}/search/suggestions`, {
      query: { q }
    })
    if (!res.ok || !res.data) {
      return { popularCategories: [], popularBrands: [], featuredProducts: [], matches: [] }
    }
    return res.data
  }

  async function fetchBrands(q = ''): Promise<Brand[]> {
    const res = await $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`, { query: { q: q || undefined } })
    return res.data || []
  }

  async function fetchBrandDetail(
    slug: string,
    query: { sort?: SortOptionValue; page?: number; limit?: number } = {}
  ): Promise<BrandDetailPayload> {
    const res = await $fetch<ApiResponse<BrandDetailPayload>>(`${apiBase}/brands/${slug}`, { query })
    if (!res.ok || !res.data) throw new Error(res.error?.message || 'Marka bulunamadı')
    return res.data
  }

  return {
    apiBase,
    fetchHome,
    fetchCategoryListing,
    fetchProductDetail,
    fetchSearchProducts,
    fetchSearchSuggestions,
    fetchBrands,
    fetchBrandDetail
  }
}
