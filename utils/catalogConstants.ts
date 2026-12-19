import type { SelectOption } from '~/types'

export interface PriceBucketOption {
  key: string
  label: string
  min?: number
  max?: number
}

export interface RatingThresholdOption {
  value: number
  label: string
}

export interface GenericFacetOption {
  label: string
  count?: number
}

export interface GenericFacetGroup {
  key: string
  title: string
  options: GenericFacetOption[]
}

export const SORT_OPTIONS: SelectOption[] = [
  { value: 'recommended', label: 'Önerilen Sıralama' },
  { value: 'price-asc', label: 'En Düşük Fiyat' },
  { value: 'price-desc', label: 'En Yüksek Fiyat' },
  { value: 'reviews-desc', label: 'En Çok Değerlendirilen' },
  { value: 'popular', label: 'En Çok Satanlar' },
  { value: 'weight-asc', label: 'Gramaj: Düşükten Yükseğe' },
  { value: 'weight-desc', label: 'Gramaj: Yüksekten Düşüğe' }
]

export const DEFAULT_PRICE_BUCKETS: PriceBucketOption[] = [
  { key: '0-250', label: "250 TL'ye kadar", min: 0, max: 250 },
  { key: '250-750', label: '250 TL - 750 TL arası', min: 250, max: 750 },
  { key: '750-1500', label: '750 TL - 1500 TL arası', min: 750, max: 1500 },
  { key: '1500-2500', label: '1500 TL - 2500 TL arası', min: 1500, max: 2500 },
  { key: '2500+', label: '2500 TL ve üzeri', min: 2500 }
]

export const RATING_THRESHOLD_OPTIONS: RatingThresholdOption[] = [
  { value: 4.5, label: '4.5 Yıldız ve Üzeri' },
  { value: 4, label: '4 Yıldız ve Üzeri' },
  { value: 3, label: '3 Yıldız ve Üzeri' },
  { value: 2, label: '2 Yıldız ve Üzeri' },
  { value: 1, label: '1 Yıldız ve Üzeri' }
]

export const GENERIC_ATTRIBUTE_GROUPS: GenericFacetGroup[] = [
  {
    key: 'weights',
    title: 'Ürün Ağırlığı',
    options: [
      { label: '0 - 1 KG arası' },
      { label: '1 - 3 KG arası' },
      { label: '3 - 7 KG arası' },
      { label: '7 - 15 KG arası' }
    ]
  }
]
