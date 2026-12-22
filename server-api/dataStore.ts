import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Brand,
  BrandDetailPayload,
  Campaign,
  CategoriesIndexPayload,
  CategoryBreadcrumb,
  CategoryListingPayload,
  CategoryNode,
  CommunityPayload,
  FeaturedBanner,
  FilterGroup,
  FilterOption,
  HeroSlide,
  HomePagePayload,
  InstallmentBank,
  LiveCategoryRecord,
  PaginationMeta,
  Product,
  ProductDetailPayload,
  RelatedCategoryTile,
  SearchSuggestionsPayload,
  SortOptionValue
} from '../types'

interface RawProductsJson {
  products: Product[]
  homeSections: {
    selectedForYou: Product[]
    didYouMean: Product[]
    petlebiTrust: Product[]
    bestSellers: Product[]
  }
  bestsellerProducts: Product[]
}

interface RawCategoriesJson {
  mainNavItems: CategoriesIndexPayload['mainNavItems']
  categoryMeta: CategoriesIndexPayload['categoryMeta']
  allCategorySlugs: string[]
  quickCategories: RelatedCategoryTile[]
  footerPopularCategories: Array<{ label: string; to: string }>
  bestsellersTopCategories: RelatedCategoryTile[]
  megaMenuItemImages: Record<string, string>
}

interface FacetEntry {
  totalCount?: number
  rootCount?: number
  parentCount?: number
  childCounts?: Record<string, number>
  brands?: Array<{ slug: string; name: string; count: number | null }>
  priceOptions?: string[]
  weightOptions?: string[]
  extraFilterGroups?: FilterGroup[]
  brandStrip?: Array<{ slug: string; name: string; logo: string }>
  relatedCards?: RelatedCategoryTile[]
  faqTitles?: string[]
  seoHtml?: string
  bedTypes?: Record<string, number>
  dogBreedSizes?: Record<string, number>
  sizes?: Record<string, number>
  colors?: Record<string, number>
}

interface WeightPreset {
  id: string
  label: string
  minKg: number
  maxKg: number
}

interface RawFacetsJson {
  colorFilterOptions: FilterOption[]
  sizeFilterOptions: FilterOption[]
  dogBreedSizeOptions: FilterOption[]
  bedTypeOptions: FilterOption[]
  pricePresets: Array<{ id: string; label: string; min: string | number; max: string | number }>
  weightPresets: WeightPreset[]
  categoryFacetCounts: Record<string, FacetEntry>
  kopekCategories: Record<string, LiveCategoryRecord>
  kemirgenCategories: Record<string, LiveCategoryRecord>
  kediCategories: Record<string, LiveCategoryRecord>
  kusCategories?: Record<string, LiveCategoryRecord>
  akvaryumCategories?: Record<string, LiveCategoryRecord>
}

interface RawBrandsJson {
  popularBrands: Brand[]
  brands: Brand[]
}

interface RawHomeJson {
  heroSlides: HeroSlide[]
  featuredBanners: FeaturedBanner[]
  quickCategories: RelatedCategoryTile[]
}

interface RawCampaignsJson {
  campaigns: Campaign[]
  installmentBanks: InstallmentBank[]
}

interface RawCommunityJson {
  adoptionListings: CommunityPayload['adoptionListings']
  blogPosts: CommunityPayload['blogPosts']
  qaItems: CommunityPayload['qaItems']
  breedsGuide: CommunityPayload['breedsGuide']
  helpFaqs: CommunityPayload['helpFaqs']
  corporatePages: CommunityPayload['corporatePages']
  footerAssets: Record<string, string>
  footerPopularCats45: Array<{ label: string; to: string }>
  footerPopularBrands15: Array<{ label: string; to: string }>
  footerPopularTerms29: Array<{ label: string; to: string }>
}

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(currentDir, 'data')

function readJsonFile<T>(filename: string): T {
  const fullPath = path.join(dataDir, filename)
  const raw = fs.readFileSync(fullPath, 'utf8')
  return JSON.parse(raw) as T
}

function normalizeTr(str = ''): string {
  return String(str)
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
}

export interface ProductQueryParams {
  category?: string
  ids?: number[]
  brands?: string[]
  colors?: string[]
  sizes?: string[]
  dogBreedSizes?: string[]
  bedTypes?: string[]
  extraAttrs?: string[]
  weights?: string[]
  petType?: string
  badge?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  q?: string
  sort?: SortOptionValue
  page?: number
  limit?: number
}

class PetlebiDataStore {
  public readonly productsJson: RawProductsJson
  public readonly categoriesJson: RawCategoriesJson
  public readonly facetsJson: RawFacetsJson
  public readonly brandsJson: RawBrandsJson
  public readonly homeJson: RawHomeJson
  public readonly campaignsJson: RawCampaignsJson
  public readonly communityJson: RawCommunityJson
  private readonly productsBySlug: Map<string, Product>
  private readonly liveCategoriesMap: Record<string, LiveCategoryRecord>

  constructor() {
    this.productsJson = readJsonFile<RawProductsJson>('products.json')
    this.categoriesJson = readJsonFile<RawCategoriesJson>('categories.json')
    this.facetsJson = readJsonFile<RawFacetsJson>('facets.json')
    this.brandsJson = readJsonFile<RawBrandsJson>('brands.json')
    this.homeJson = readJsonFile<RawHomeJson>('home.json')
    this.campaignsJson = readJsonFile<RawCampaignsJson>('campaigns.json')
    this.communityJson = readJsonFile<RawCommunityJson>('community.json')

    this.productsBySlug = new Map(this.productsJson.products.map((p) => [p.slug, p]))
    this.liveCategoriesMap = {
      ...this.facetsJson.kopekCategories,
      ...this.facetsJson.kemirgenCategories,
      ...this.facetsJson.kediCategories,
      ...(this.facetsJson.kusCategories || {}),
      ...(this.facetsJson.akvaryumCategories || {})
    }
  }

  public getHomePayload(): HomePagePayload {
    return {
      heroSlides: this.homeJson.heroSlides,
      featuredBanners: this.homeJson.featuredBanners,
      quickCategories: this.homeJson.quickCategories,
      sections: this.productsJson.homeSections,
      popularBrands: this.brandsJson.popularBrands
    }
  }

  public getCategoriesIndex(): CategoriesIndexPayload {
    return {
      mainNavItems: this.categoriesJson.mainNavItems,
      categoryMeta: this.categoriesJson.categoryMeta,
      allCategorySlugs: this.categoriesJson.allCategorySlugs,
      quickCategories: this.categoriesJson.quickCategories,
      footerPopularCategories: this.categoriesJson.footerPopularCategories,
      liveCategories: this.liveCategoriesMap
    }
  }

  public applyFiltersAndSort(list: Product[], params: ProductQueryParams): Product[] {
    let result = [...list]

    if (params.petType) {
      result = result.filter((p) => p.petType === params.petType)
    }
    if (params.badge) {
      const b = normalizeTr(params.badge)
      result = result.filter((p) => (p.badges || []).some((x) => normalizeTr(x).includes(b)))
    }
    if (params.brands && params.brands.length > 0) {
      result = result.filter((p) => params.brands!.includes(p.brandSlug))
    }
    if (params.colors && params.colors.length > 0) {
      result = result.filter((p) => (p.colors || []).some((c) => params.colors!.includes(c)))
    }
    if (params.sizes && params.sizes.length > 0) {
      result = result.filter((p) => (p.size ? params.sizes!.includes(p.size) : false))
    }
    if (params.dogBreedSizes && params.dogBreedSizes.length > 0) {
      result = result.filter((p) => (p.dogBreedSizes || []).some((d) => params.dogBreedSizes!.includes(d)))
    }
    if (params.bedTypes && params.bedTypes.length > 0) {
      result = result.filter((p) => (p.bedType ? params.bedTypes!.includes(p.bedType) : false))
    }
    if (params.extraAttrs && params.extraAttrs.length > 0) {
      const terms = params.extraAttrs
        .map((a) => normalizeTr(a.split(':')[1] || '').replace(/-/g, ' '))
        .filter(Boolean)
      result = result.filter((p) => {
        const hay = normalizeTr(`${p.title} ${(p.features || []).join(' ')} ${p.description || ''}`)
        return terms.some((t) => hay.includes(t.split(' ')[0] || ''))
      })
    }
    if (params.minPrice !== undefined && !Number.isNaN(params.minPrice)) {
      result = result.filter((p) => p.price >= params.minPrice!)
    }
    if (params.maxPrice !== undefined && !Number.isNaN(params.maxPrice)) {
      result = result.filter((p) => p.price <= params.maxPrice!)
    }
    if (params.weights && params.weights.length > 0) {
      result = result.filter((p) =>
        params.weights!.some((wId) => {
          const preset = this.facetsJson.weightPresets.find((x) => x.id === wId)
          if (!preset) return true
          return p.weightKg >= preset.minKg && p.weightKg <= preset.maxKg
        })
      )
    }
    if (params.minRating !== undefined && params.minRating > 0) {
      result = result.filter((p) => p.rating >= params.minRating!)
    }
    if (params.q && params.q.trim()) {
      const q = normalizeTr(params.q.trim())
      result = result.filter(
        (p) =>
          normalizeTr(p.title).includes(q) ||
          normalizeTr(p.brand).includes(q) ||
          normalizeTr(p.description || '').includes(q)
      )
    }

    switch (params.sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'weight-asc':
        result.sort((a, b) => (a.weightKg || 0) - (b.weightKg || 0))
        break
      case 'weight-desc':
        result.sort((a, b) => (b.weightKg || 0) - (a.weightKg || 0))
        break
      case 'reviews-desc':
        result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
        break
      case 'popular':
        result.sort((a, b) => (b.rating || 0) * (b.reviewCount || 0) - (a.rating || 0) * (a.reviewCount || 0))
        break
      default:
        break
    }

    return result
  }

  public paginate<T>(list: T[], page = 1, limit = 31): { items: T[]; meta: PaginationMeta } {
    const safeLimit = Math.max(1, Math.min(5000, limit))
    const total = list.length
    const totalPages = Math.max(1, Math.ceil(total / safeLimit))
    const safePage = Math.max(1, Math.min(totalPages, page))
    const start = (safePage - 1) * safeLimit
    return {
      items: list.slice(start, start + safeLimit),
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages
      }
    }
  }

  public getProductsQuery(params: ProductQueryParams): { products: Product[]; pagination: PaginationMeta } {
    let base = this.productsJson.products
    if (params.ids?.length) {
      const idSet = new Set(params.ids)
      base = base.filter((p) => idSet.has(p.id))
    }
    if (params.category) {
      const slug = this.normalizeCategorySlug(params.category)
      const liveCat = this.liveCategoriesMap[slug]
      if (liveCat) {
        if (liveCat.totalCount === 0) {
          base = []
        } else {
          base = liveCat.productSlugs.map((s) => this.productsBySlug.get(s)).filter((p): p is Product => Boolean(p))
        }
      } else if (slug === 'cok-satanlar') {
        base = this.productsJson.bestsellerProducts
      } else {
        base = this.resolveGenericCategoryProducts(slug)
      }
    }

    const filtered = this.applyFiltersAndSort(base, params)
    const { items, meta } = this.paginate(filtered, params.page || 1, params.limit || 31)
    return { products: items, pagination: meta }
  }

  public getProductBySlug(slug: string): ProductDetailPayload | null {
    const clean = String(slug || '').replace(/\.html$/, '')
    const product = this.productsBySlug.get(clean)
    if (!product) return null

    const sameSub = this.productsJson.products.filter(
      (p) => p.slug !== product.slug && (p.subCategorySlug === product.subCategorySlug || p.petType === product.petType)
    )
    const relatedProducts = sameSub.slice(0, 10)

    return {
      product,
      relatedProducts,
      installmentBanks: this.campaignsJson.installmentBanks
    }
  }

  public getRelatedProducts(slug: string): Product[] {
    const detail = this.getProductBySlug(slug)
    return detail ? detail.relatedProducts : []
  }

  private normalizeCategorySlug(rawSlug: string): string {
    const rootMap: Record<string, string> = {
      'kedi-petshop-urunleri': 'kedi-urunleri',
      'kopek-petshop-urunleri': 'kopek-urunleri',
      'akvaryum-petshop-urunleri': 'akvaryum-urunleri',
      'kus-petshop-urunleri': 'kus-urunleri',
      'kemirgen-petshop-urunleri': 'kemirgen-urunleri'
    }
    return rootMap[rawSlug] || rawSlug
  }

  private resolveGenericCategoryProducts(slug: string): Product[] {
    const rootPets = ['kedi-urunleri', 'kopek-urunleri', 'akvaryum-urunleri', 'kus-urunleri', 'kemirgen-urunleri']
    if (rootPets.includes(slug)) {
      const pet = slug.split('-')[0]
      return this.productsJson.products.filter((p) => p.petType === pet)
    }
    const exact = this.productsJson.products.filter((p) => p.categorySlug === slug)
    if (exact.length > 0) return exact

    const subMatch = this.productsJson.products.filter(
      (p) => p.subCategorySlug === slug || (p.categoryPath || []).includes(slug)
    )
    if (subMatch.length > 0) return subMatch

    const meta = this.categoriesJson.categoryMeta[slug]
    if (meta?.petType) {
      return this.productsJson.products.filter((p) => p.petType === meta.petType)
    }
    return this.productsJson.products
  }

  public getCategoryListing(rawSlug: string, params: ProductQueryParams): CategoryListingPayload | null {
    const slug = this.normalizeCategorySlug(rawSlug)
    const liveCat = this.liveCategoriesMap[slug] || null
    const meta = this.categoriesJson.categoryMeta[slug] || null

    if (!liveCat && !meta && slug !== 'cok-satanlar' && slug !== 'arama') {
      return null
    }

    const title = liveCat?.h1 || meta?.title || (slug === 'cok-satanlar' ? 'Çok Satanlar' : 'Ürünler')

    let baseProducts: Product[] = []
    if (slug === 'cok-satanlar') {
      baseProducts = this.productsJson.bestsellerProducts
    } else if (liveCat) {
      baseProducts =
        liveCat.totalCount === 0
          ? []
          : liveCat.productSlugs.map((s) => this.productsBySlug.get(s)).filter((p): p is Product => Boolean(p))
    } else if (slug === 'arama') {
      baseProducts = this.productsJson.products
    } else {
      baseProducts = this.resolveGenericCategoryProducts(slug)
    }

    const hasFilters = Boolean(
      (params.brands && params.brands.length) ||
        (params.colors && params.colors.length) ||
        (params.sizes && params.sizes.length) ||
        (params.dogBreedSizes && params.dogBreedSizes.length) ||
        (params.bedTypes && params.bedTypes.length) ||
        (params.extraAttrs && params.extraAttrs.length) ||
        (params.weights && params.weights.length) ||
        params.minPrice !== undefined ||
        params.maxPrice !== undefined ||
        params.q?.trim() ||
        (params.minRating && params.minRating > 0)
    )

    const filtered = this.applyFiltersAndSort(baseProducts, params)
    const page = params.page || 1
    const limit = params.limit || 31
    const displayedTotalCount = hasFilters || params.q ? filtered.length : liveCat ? liveCat.totalCount : meta?.count || filtered.length

    const effectiveTotal = hasFilters || params.q ? filtered.length : Math.max(filtered.length, displayedTotalCount)
    const totalPages = Math.max(1, Math.ceil(effectiveTotal / limit))
    const safePage = Math.max(1, Math.min(totalPages, page))

    let pageItems: Product[] = []
    if (filtered.length > 0) {
      if (hasFilters || params.q) {
        const start = (safePage - 1) * limit
        pageItems = filtered.slice(start, start + limit)
      } else {
        const start = (safePage - 1) * limit
        const isLast = safePage === totalPages
        const targetCount = isLast ? Math.max(1, displayedTotalCount - (totalPages - 1) * limit) : limit
        if (start + targetCount <= filtered.length) {
          pageItems = filtered.slice(start, start + targetCount)
        } else {
          const offset = filtered.length > 0 ? ((safePage - 1) * 7) % filtered.length : 0
          const rotated = [...filtered.slice(offset), ...filtered.slice(0, offset)]
          const seen = new Set(rotated.map((p) => p.slug))
          const pet = meta?.petType || filtered[0]?.petType || 'kopek'
          for (const candidate of this.productsJson.products) {
            if (rotated.length >= targetCount) break
            if (candidate.petType === pet && !seen.has(candidate.slug)) {
              seen.add(candidate.slug)
              rotated.push(candidate)
            }
          }
          pageItems = rotated.slice(0, targetCount)
        }
      }
    }

    const facets = this.facetsJson.categoryFacetCounts[slug]
    const breadcrumbs: CategoryBreadcrumb[] = liveCat?.breadcrumbs?.length
      ? liveCat.breadcrumbs
      : this.buildBreadcrumbs(slug, title)

    const sidebarTree: CategoryNode[] = liveCat?.tree?.length
      ? liveCat.tree
      : this.buildSidebarTree(slug)

    const rawRelatedTiles: RelatedCategoryTile[] =
      slug === 'cok-satanlar'
        ? this.categoriesJson.bestsellersTopCategories
        : liveCat
        ? liveCat.relCards || []
        : facets?.relatedCards || this.buildRelatedTiles(slug)

    const mmImages = this.categoriesJson.megaMenuItemImages || {}
    const relatedTiles: RelatedCategoryTile[] = rawRelatedTiles.map((tile) => ({
      ...tile,
      image: tile.image || mmImages[tile.to.replace(/^\//, '').split('?')[0]] || ''
    }))

    const brandStrip = liveCat ? liveCat.brandStrip || [] : facets?.brandStrip || []

    let availableBrands = liveCat ? liveCat.brands || [] : facets?.brands || []
    if (!liveCat && !availableBrands.length) {
      const map = new Map<string, { slug: string; name: string; count: number }>()
      for (const p of baseProducts) {
        const entry = map.get(p.brandSlug) || { slug: p.brandSlug, name: p.brand, count: 0 }
        entry.count++
        map.set(p.brandSlug, entry)
      }
      availableBrands = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    }

    return {
      slug,
      title,
      totalCount: displayedTotalCount,
      breadcrumbs,
      sidebarTree,
      relatedTiles,
      brandStrip,
      availableBrands,
      priceOptions: liveCat ? liveCat.priceOptions : facets?.priceOptions || [],
      weightOptions: liveCat ? liveCat.weightOptions : facets?.weightOptions || [],
      showWeightFilter: liveCat ? Boolean(liveCat.hasWeightFilter) : false,
      colorOptions: liveCat ? liveCat.colorOptions : [],
      extraFilterGroups: liveCat ? liveCat.extraFilters : facets?.extraFilterGroups || [],
      faqTitles: liveCat ? liveCat.faqTitles : facets?.faqTitles || [],
      liveFaqData: liveCat?.liveFaqData || null,
      seoHtml: liveCat ? liveCat.seoHtml : facets?.seoHtml || '',
      products: pageItems,
      allCategoryProducts: baseProducts.slice(0, 31),
      pagination: {
        page: safePage,
        limit,
        total: displayedTotalCount,
        totalPages
      }
    }
  }

  private buildBreadcrumbs(slug: string, title: string): CategoryBreadcrumb[] {
    if (slug === 'cok-satanlar') {
      return [{ label: 'Çok Satanlar Ürünleri', to: '/cok-satanlar' }, { label: 'Çok Satanlar' }]
    }
    for (const top of this.categoriesJson.mainNavItems) {
      if (!top.subcategories) continue
      if (top.slug === slug) {
        return [{ label: `${top.label} Ürünleri`, to: `/${top.slug}` }, { label: top.label }]
      }
      for (const sub of top.subcategories) {
        if (sub.slug === slug) {
          return [{ label: `${top.label} Ürünleri`, to: `/${top.slug}` }, { label: sub.name }]
        }
        if ((sub.children || []).some((c) => c.slug === slug)) {
          return [
            { label: `${top.label} Ürünleri`, to: `/${top.slug}` },
            { label: sub.name, to: `/${sub.slug}` },
            { label: title }
          ]
        }
      }
    }
    return [{ label: title }]
  }

  private buildSidebarTree(slug: string): CategoryNode[] {
    if (slug === 'cok-satanlar') {
      return [{ name: 'Çok Satanlar', slug: 'cok-satanlar', count: 597, level: 0 }]
    }
    const facets = this.facetsJson.categoryFacetCounts[slug]
    for (const top of this.categoriesJson.mainNavItems) {
      if (!top.subcategories) continue
      if (top.slug === slug) {
        return [
          { name: top.label, slug: top.slug, count: top.count ?? null, level: 0 },
          ...top.subcategories.map((s) => ({ name: s.name, slug: s.slug, count: s.count ?? null, level: 1 }))
        ]
      }
      for (const sub of top.subcategories) {
        const isChild = (sub.children || []).some((c) => c.slug === slug)
        if (sub.slug === slug || isChild) {
          const parentFacet = this.facetsJson.categoryFacetCounts[sub.slug]
          const childCounts = parentFacet?.childCounts || facets?.childCounts || {}
          return [
            { name: top.label, slug: top.slug, count: facets?.rootCount ?? top.count ?? null, level: 0 },
            { name: sub.name, slug: sub.slug, count: parentFacet?.totalCount ?? sub.count ?? null, level: 1 },
            ...(sub.children || []).map((c) => ({
              name: c.name,
              slug: c.slug,
              count: childCounts[c.slug] ?? null,
              level: 2,
              isChild: true
            }))
          ]
        }
      }
    }
    return []
  }

  private buildRelatedTiles(slug: string): RelatedCategoryTile[] {
    const imgs = this.categoriesJson.megaMenuItemImages || {}
    for (const top of this.categoriesJson.mainNavItems) {
      if (!top.subcategories) continue
      if (top.slug === slug) {
        return top.subcategories.map((s) => ({
          title: s.name,
          to: `/${s.slug}`,
          image: imgs[s.slug] || this.categoriesJson.quickCategories[0]?.image || ''
        }))
      }
      for (const sub of top.subcategories) {
        const isChild = (sub.children || []).some((c) => c.slug === slug)
        if (sub.slug === slug || isChild) {
          const list = isChild ? [...(sub.related || []), ...(sub.children || [])] : [...(sub.children || []), ...(sub.related || [])]
          return list.map((item) => ({
            title: item.name,
            to: `/${item.slug}`,
            image: imgs[item.slug] || this.categoriesJson.quickCategories[0]?.image || ''
          }))
        }
      }
    }
    return this.categoriesJson.quickCategories.slice(0, 10)
  }

  public getBrands(q?: string, popularOnly?: boolean): Brand[] {
    let list = [...this.brandsJson.brands]
    if (popularOnly) list = list.filter((b) => b.popular)
    if (q && q.trim()) {
      const nq = normalizeTr(q.trim())
      list = list.filter((b) => normalizeTr(b.name).includes(nq))
    }
    return list
  }

  public getBrandDetail(slug: string, params: ProductQueryParams): BrandDetailPayload | null {
    const brand = this.brandsJson.brands.find((b) => b.slug === slug)
    if (!brand) return null

    const allBrandProducts = this.productsJson.products.filter(
      (p) => p.brandSlug === brand.slug || normalizeTr(p.brand) === normalizeTr(brand.name)
    )
    const filtered = this.applyFiltersAndSort(allBrandProducts, params)
    const { items, meta } = this.paginate(filtered, params.page || 1, params.limit || 24)

    return {
      brand,
      products: items,
      pagination: meta
    }
  }

  public getSearchSuggestions(q: string): SearchSuggestionsPayload {
    const norm = normalizeTr(q.trim())
    const matches = norm
      ? this.productsJson.products
          .filter((p) => normalizeTr(p.title).includes(norm) || normalizeTr(p.brand).includes(norm))
          .slice(0, 6)
      : []

    return {
      popularCategories: [
        { label: 'Kedi Maması', to: '/kedi-mamasi' },
        { label: 'Köpek Maması', to: '/kopek-mamasi' },
        { label: 'Kedi Kumu', to: '/kedi-kumu' },
        { label: 'Kedi Konserve Maması', to: '/kedi-konserve-mamasi' },
        { label: 'Köpek Ödül Maması', to: '/kopek-odul-mamasi' },
        { label: 'Muhabbet Kuşu Yemi', to: '/muhabbet-kusu-yemi' }
      ],
      popularBrands: this.brandsJson.popularBrands.slice(0, 8).map((b) => ({
        label: b.name,
        slug: b.slug,
        to: `/marka/${b.slug}`
      })),
      featuredProducts: this.productsJson.homeSections.selectedForYou.slice(0, 4),
      matches
    }
  }

  public getCampaigns(tab?: string): { campaigns: Campaign[]; installmentBanks: InstallmentBank[] } {
    const campaigns =
      tab && tab !== 'tumu'
        ? this.campaignsJson.campaigns.filter((c) => c.category === tab)
        : this.campaignsJson.campaigns
    return {
      campaigns,
      installmentBanks: this.campaignsJson.installmentBanks
    }
  }

  public getCommunity(): CommunityPayload {
    return {
      adoptionListings: this.communityJson.adoptionListings,
      blogPosts: this.communityJson.blogPosts,
      qaItems: this.communityJson.qaItems,
      breedsGuide: this.communityJson.breedsGuide,
      helpFaqs: this.communityJson.helpFaqs,
      corporatePages: this.communityJson.corporatePages,
      campaigns: this.campaignsJson.campaigns
    }
  }
}

export const dataStore = new PetlebiDataStore()
