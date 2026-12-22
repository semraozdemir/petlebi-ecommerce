import cors from 'cors'
import dotenv from 'dotenv'
import express, { type NextFunction, type Request, type Response } from 'express'
import type { ApiResponse, SortOptionValue } from '../types'
import { dataStore, type ProductQueryParams } from './dataStore'

dotenv.config()

const app = express()
const PORT = Number(process.env.API_PORT || 3001)

app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)
app.use(express.json())

function parseArrayParam(val: unknown): string[] | undefined {
  if (!val) return undefined
  const raw = Array.isArray(val) ? val.join(',') : String(val)
  const arr = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  return arr.length ? arr : undefined
}

function parseNumberParam(val: unknown): number | undefined {
  if (val === undefined || val === null || val === '') return undefined
  const n = Number(val)
  return Number.isFinite(n) ? n : undefined
}

function parseQueryParams(query: Request['query']): ProductQueryParams {
  const rawIds = parseArrayParam(query.ids)
  const ids = rawIds?.map((v) => Number(v)).filter((n) => Number.isFinite(n) && n > 0)
  return {
    category: typeof query.category === 'string' ? query.category : undefined,
    ids: ids && ids.length ? ids : undefined,
    brands: parseArrayParam(query.brands ?? query.marka),
    colors: parseArrayParam(query.colors),
    sizes: parseArrayParam(query.sizes),
    dogBreedSizes: parseArrayParam(query.dogBreedSizes),
    bedTypes: parseArrayParam(query.bedTypes),
    extraAttrs: parseArrayParam(query.extraAttrs),
    weights: parseArrayParam(query.weights),
    petType: typeof query.petType === 'string' ? query.petType : undefined,
    badge: typeof query.badge === 'string' ? query.badge : undefined,
    minPrice: parseNumberParam(query.minPrice),
    maxPrice: parseNumberParam(query.maxPrice),
    minRating: parseNumberParam(query.minRating),
    q: typeof query.q === 'string' ? query.q : typeof query.keyword === 'string' ? query.keyword : undefined,
    sort: (typeof query.sort === 'string' ? query.sort : 'recommended') as SortOptionValue,
    page: parseNumberParam(query.page) ?? 1,
    limit: parseNumberParam(query.limit) ?? 31
  }
}

function sendOk<T>(res: Response, data: T): void {
  const payload: ApiResponse<T> = { ok: true, data }
  res.json(payload)
}

function sendError(res: Response, status: number, code: string, message: string): void {
  const payload: ApiResponse<null> = {
    ok: false,
    data: null,
    error: { code, message, status }
  }
  res.status(status).json(payload)
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  sendOk(res, {
    status: 'up',
    service: 'petlebi-local-catalog-api',
    productsCount: dataStore.productsJson.products.length,
    categoriesCount: dataStore.categoriesJson.allCategorySlugs.length,
    brandsCount: dataStore.brandsJson.brands.length
  })
})

// 2. Ana sayfa vitrin verileri (hero slider, bannerlar, hızlı kategoriler, 4 ürün karuseli, popüler markalar)
app.get('/api/home', (_req: Request, res: Response) => {
  sendOk(res, dataStore.getHomePayload())
})

// 3. Banner listesi
app.get('/api/banners', (_req: Request, res: Response) => {
  sendOk(res, {
    heroSlides: dataStore.homeJson.heroSlides,
    featuredBanners: dataStore.homeJson.featuredBanners
  })
})

// 4. Ürün listesi (filtreleme + sıralama + sayfalama destekli)
app.get('/api/products', (req: Request, res: Response) => {
  const params = parseQueryParams(req.query)
  const result = dataStore.getProductsQuery(params)
  res.json({
    ok: true,
    data: result.products,
    meta: result.pagination
  })
})

// 5. Tekil ürün detayı
app.get('/api/products/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug || '')
  const detail = dataStore.getProductBySlug(slug)
  if (!detail) {
    sendError(res, 404, 'PRODUCT_NOT_FOUND', `"${slug}" ürünü bulunamadı.`)
    return
  }
  sendOk(res, detail)
})

// 6. Benzer ürünler
app.get('/api/products/:slug/related', (req: Request, res: Response) => {
  const slug = String(req.params.slug || '')
  const detail = dataStore.getProductBySlug(slug)
  if (!detail) {
    sendError(res, 404, 'PRODUCT_NOT_FOUND', `"${slug}" için benzer ürünler bulunamadı.`)
    return
  }
  sendOk(res, detail.relatedProducts)
})

// 7. Tüm kategoriler ve navigasyon ağacı
app.get('/api/categories', (_req: Request, res: Response) => {
  sendOk(res, dataStore.getCategoriesIndex())
})

// 8. Tekil kategori listeleme + filtreleme + sıralama + sayfalama
app.get('/api/categories/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug || '')
  const params = parseQueryParams(req.query)
  const listing = dataStore.getCategoryListing(slug, params)
  if (!listing) {
    sendError(res, 404, 'CATEGORY_NOT_FOUND', `"${slug}" kategorisi bulunamadı.`)
    return
  }
  sendOk(res, listing)
})

// 9. Marka dizini
app.get('/api/brands', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q : undefined
  const popular = req.query.popular === 'true'
  sendOk(res, dataStore.getBrands(q, popular))
})

// 10. Marka / mağaza detay ve ürünleri (sıralama + sayfalama destekli)
app.get('/api/brands/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug || '')
  const params = parseQueryParams(req.query)
  const detail = dataStore.getBrandDetail(slug, params)
  if (!detail) {
    sendError(res, 404, 'BRAND_NOT_FOUND', `"${slug}" markası bulunamadı.`)
    return
  }
  sendOk(res, detail)
})

// 11. Kampanyalar ve taksit oranları
app.get('/api/campaigns', (req: Request, res: Response) => {
  const tab = typeof req.query.tab === 'string' ? req.query.tab : undefined
  sendOk(res, dataStore.getCampaigns(tab))
})

// 12. Tam metin ürün arama (filtreleme + sıralama + sayfalama destekli)
app.get('/api/search', (req: Request, res: Response) => {
  const params = parseQueryParams(req.query)
  const filtered = dataStore.applyFiltersAndSort(dataStore.productsJson.products, params)
  const { items, meta } = dataStore.paginate(filtered, params.page || 1, params.limit || 31)
  res.json({
    ok: true,
    data: items,
    meta
  })
})

// 13. Canlı arama önerileri
app.get('/api/search/suggestions', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q : ''
  sendOk(res, dataStore.getSearchSuggestions(q))
})

// 14. Pati Kulüp, Yuva Arayanlar, Yardım ve Kurumsal içerikler
app.get('/api/community', (_req: Request, res: Response) => {
  sendOk(res, dataStore.getCommunity())
})

// 15. Footer popüler linkler ve ödeme/güven varlıkları
app.get('/api/footer', (_req: Request, res: Response) => {
  sendOk(res, {
    assets: dataStore.communityJson.footerAssets,
    popularCats45: dataStore.communityJson.footerPopularCats45,
    popularBrands15: dataStore.communityJson.footerPopularBrands15,
    popularTerms29: dataStore.communityJson.footerPopularTerms29
  })
})

// Tanımsız API uçları için tutarlı 404 JSON yanıtı
app.use('/api/*', (req: Request, res: Response) => {
  sendError(res, 404, 'ENDPOINT_NOT_FOUND', `İstenen API ucu bulunamadı: ${req.originalUrl}`)
})

// Beklenmeyen sunucu hataları için tutarlı 500 JSON yanıtı
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Express API Error]', err)
  sendError(res, 500, 'INTERNAL_SERVER_ERROR', 'Sunucu tarafında beklenmeyen bir hata oluştu.')
})

app.listen(PORT, () => {
  console.log(`Petlebi Yerel Katalog API çalışıyor: http://localhost:${PORT}/api/health`)
})
