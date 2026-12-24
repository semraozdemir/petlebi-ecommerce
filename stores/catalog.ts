import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ApiResponse, Brand, CategoriesIndexPayload, HomePagePayload, MainNavItem, Product } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>([])
  const brands = ref<Brand[]>([])
  const popularBrands = ref<Brand[]>([])
  const mainNavItems = ref<MainNavItem[]>([])
  const homeData = ref<HomePagePayload | null>(null)
  const categoriesIndex = ref<CategoriesIndexPayload | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const productsByIdsError = ref<string | null>(null)

  function getApiBase(): string {
    return String(useRuntimeConfig().public.apiBase || 'http://localhost:3001/api')
  }

  async function fetchCategoriesIndex(): Promise<CategoriesIndexPayload | null> {
    if (categoriesIndex.value) return categoriesIndex.value
    try {
      const res = await $fetch<ApiResponse<CategoriesIndexPayload>>(`${getApiBase()}/categories`)
      if (res.ok && res.data) {
        categoriesIndex.value = res.data
        mainNavItems.value = res.data.mainNavItems
      }
      return categoriesIndex.value
    } catch {
      return null
    }
  }

  async function fetchHomeData(): Promise<HomePagePayload | null> {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiResponse<HomePagePayload>>(`${getApiBase()}/home`)
      if (res.ok && res.data) {
        homeData.value = res.data
        popularBrands.value = res.data.popularBrands
        const collected = [
          ...res.data.sections.selectedForYou,
          ...res.data.sections.didYouMean,
          ...res.data.sections.petlebiTrust,
          ...res.data.sections.bestSellers
        ]
        mergeProducts(collected)
      }
      return homeData.value
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ana sayfa verileri alınamadı.'
      return null
    } finally {
      loading.value = false
    }
  }

  async function fetchAllProducts(limit = 5000): Promise<Product[]> {
    try {
      const res = await $fetch<ApiResponse<Product[]>>(`${getApiBase()}/products`, {
        query: { limit }
      })
      if (res.ok && Array.isArray(res.data)) {
        mergeProducts(res.data)
      }
      return products.value
    } catch {
      return products.value
    }
  }

  async function fetchProductsByIds(ids: number[]): Promise<Product[]> {
    const existingIds = new Set(products.value.map((p) => p.id))
    const missingIds = Array.from(new Set(ids.filter((id) => Number.isFinite(id) && id > 0 && !existingIds.has(id))))
    productsByIdsError.value = null
    if (!missingIds.length) return products.value
    try {
      const res = await $fetch<ApiResponse<Product[]>>(`${getApiBase()}/products`, {
        query: {
          ids: missingIds.join(','),
          limit: missingIds.length
        }
      })
      if (res.ok && Array.isArray(res.data)) {
        mergeProducts(res.data)
      }
      return products.value
    } catch (err) {
      productsByIdsError.value = err instanceof Error ? err.message : 'Ürün bilgileri alınamadı.'
      return products.value
    }
  }

  async function fetchBrands(): Promise<Brand[]> {
    if (brands.value.length) return brands.value
    try {
      const res = await $fetch<ApiResponse<Brand[]>>(`${getApiBase()}/brands`)
      if (res.ok && Array.isArray(res.data)) {
        brands.value = res.data
        popularBrands.value = res.data.filter((b) => b.popular)
      }
      return brands.value
    } catch {
      return []
    }
  }

  function mergeProducts(incoming: Product[]): void {
    const map = new Map<string, Product>(products.value.map((p) => [p.slug, p]))
    for (const item of incoming) {
      map.set(item.slug, item)
    }
    products.value = Array.from(map.values())
  }

  return {
    products,
    brands,
    popularBrands,
    mainNavItems,
    homeData,
    categoriesIndex,
    loading,
    error,
    productsByIdsError,
    fetchCategoriesIndex,
    fetchHomeData,
    fetchAllProducts,
    fetchProductsByIds,
    fetchBrands,
    mergeProducts
  }
})
