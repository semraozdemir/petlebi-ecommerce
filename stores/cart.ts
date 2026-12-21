import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem, Coupon, CouponResult, LastAddedCartItem, Product, ProductGift } from '~/types'
import { useAuthStore } from './auth'
import { useCatalogStore } from './catalog'

const CART_STORAGE_KEY = 'petlebi_cart_v2'
const COUPON_STORAGE_KEY = 'petlebi_coupon_v2'
export const FREE_SHIPPING_THRESHOLD = 999
export const STANDARD_SHIPPING_FEE = 79

const VALID_COUPONS: Record<string, Coupon & { minSubtotal?: number }> = {
  PATI10: { code: 'PATI10', type: 'percent', value: 10, label: '%10 İndirim Kuponu' },
  PET10: { code: 'PET10', type: 'percent', value: 10, label: '%10 İndirim Kuponu' },
  PETLEBI50: { code: 'PETLEBI50', type: 'fixed', value: 50, label: '50 TL İndirim Kuponu' },
  HOSGELDIN: { code: 'HOSGELDIN', type: 'fixed', value: 100, label: '100 TL Hoş Geldin İndirimi' },
  APP250: {
    code: 'APP250',
    type: 'fixed',
    value: 250,
    minSubtotal: 2000,
    label: '2.000 TL Üzeri 250 TL İndirim'
  }
}

function normalizeCouponCode(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/İ/g, 'I')
    .replace(/ı/g, 'I')
    .replace(/i/g, 'I')
    .toUpperCase()
}

function computeDiscountPct(price: number, oldPrice?: number | null, fallback = 0): number {
  if (oldPrice && oldPrice > price) {
    return Math.max(1, Math.round(((oldPrice - price) / oldPrice) * 100))
  }
  return oldPrice !== undefined ? 0 : fallback
}

function normalizeCartItem(item: CartItem): CartItem {
  const safeOldPrice = item.oldPrice && item.oldPrice > item.price ? item.oldPrice : item.price
  return {
    ...item,
    oldPrice: safeOldPrice,
    cartDiscountPercent: computeDiscountPct(item.price, item.oldPrice, item.cartDiscountPercent || 0)
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const couponCode = ref<string>('')
  const appliedCoupon = ref<Coupon | null>(null)
  const addToCartDrawerOpen = ref<boolean>(false)
  const lastAddedItem = ref<LastAddedCartItem | null>(null)
  const hydrated = ref<boolean>(false)

  function persist(): void {
    if (!import.meta.client) return
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items.value))
      if (appliedCoupon.value) {
        localStorage.setItem(COUPON_STORAGE_KEY, appliedCoupon.value.code)
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY)
      }
    } catch {
      // ignore
    }
    const authStore = useAuthStore()
    if (authStore.user?.uid) {
      useFirebaseDb().syncCart(authStore.user.uid, items.value).catch(() => {})
    }
  }

  function hydrate(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as unknown
        if (Array.isArray(parsed)) {
          items.value = (parsed as CartItem[]).map(normalizeCartItem)
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items.value))
        }
      }
      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY)
      if (savedCoupon) {
        const norm = normalizeCouponCode(savedCoupon)
        const match = VALID_COUPONS[norm]
        if (match && (!match.minSubtotal || subtotal.value >= match.minSubtotal)) {
          appliedCoupon.value = match
          couponCode.value = match.code
        }
      }
    } catch {
      // ignore
    }
  }

  const totalItems = computed<number>(() => items.value.reduce((sum, item) => sum + item.qty, 0))

  const grossSubtotal = computed<number>(() =>
    items.value.reduce((sum, item) => sum + (item.oldPrice || item.price) * item.qty, 0)
  )

  const subtotal = computed<number>(() =>
    items.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  )

  const cartDiscountTotal = computed<number>(() => Math.max(0, grossSubtotal.value - subtotal.value))

  const couponDiscount = computed<number>(() => {
    if (!appliedCoupon.value || subtotal.value <= 0) return 0
    if (appliedCoupon.value.type === 'percent') {
      return Math.round((subtotal.value * appliedCoupon.value.value) / 100)
    }
    return Math.min(subtotal.value, appliedCoupon.value.value)
  })

  const isFreeShipping = computed<boolean>(() => subtotal.value >= FREE_SHIPPING_THRESHOLD || subtotal.value === 0)
  const shippingFee = computed<number>(() => (isFreeShipping.value ? 0 : STANDARD_SHIPPING_FEE))
  const remainingForFreeShipping = computed<number>(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value)
  )

  const finalTotal = computed<number>(() =>
    Math.max(0, subtotal.value - couponDiscount.value + shippingFee.value)
  )

  const paraPuanEarned = computed<number>(() =>
    Number((Math.max(0, subtotal.value - couponDiscount.value) * 0.04).toFixed(2))
  )

  const giftItems = computed<ProductGift[]>(() => {
    const catalogStore = useCatalogStore()
    const map = new Map<string, ProductGift>()
    for (const item of items.value) {
      const product = catalogStore.products.find((p) => p.id === item.id)
      if (product?.gifts?.length) {
        for (const gift of product.gifts) {
          if (!map.has(gift.id)) map.set(gift.id, gift)
        }
      }
    }
    return Array.from(map.values())
  })

  const giftsTotalValue = computed<number>(() =>
    Number(giftItems.value.reduce((sum, g) => sum + g.value, 0).toFixed(2))
  )

  function addItem(product: Product, qty = 1, openDrawer = true): void {
    const existing = items.value.find((i) => i.id === product.id)
    if (existing) {
      existing.qty += qty
    } else {
      items.value.push(
        normalizeCartItem({
          id: product.id,
          slug: product.slug,
          title: product.title,
          brand: product.brand,
          price: product.price,
          oldPrice: product.oldPrice || product.price,
          cartDiscountPercent: product.cartDiscountPercent || 0,
          image: product.image,
          weightLabel: product.weightLabel,
          qty
        })
      )
    }
    lastAddedItem.value = {
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      oldPrice: product.oldPrice || product.price,
      image: product.image,
      qty
    }
    persist()
    if (openDrawer) {
      addToCartDrawerOpen.value = true
    }
  }

  function updateQty(productId: number, qty: number): void {
    const target = items.value.find((i) => i.id === productId)
    if (!target) return
    if (qty <= 0) {
      removeItem(productId)
      return
    }
    target.qty = Math.min(20, qty)
    persist()
  }

  function removeItem(productId: number): void {
    items.value = items.value.filter((i) => i.id !== productId)
    if (items.value.length === 0) {
      appliedCoupon.value = null
      couponCode.value = ''
    }
    persist()
  }

  function clearCart(): void {
    items.value = []
    appliedCoupon.value = null
    couponCode.value = ''
    persist()
  }

  function applyCoupon(code: string): CouponResult {
    const normalized = normalizeCouponCode(code)
    if (!normalized) {
      return { ok: false, message: 'Lütfen bir kupon kodu girin. (Örn: PATI10, PETLEBI50, APP250)' }
    }
    const match = VALID_COUPONS[normalized]
    if (!match) {
      return {
        ok: false,
        message: `"${normalized}" geçersiz kupon kodu. (Geçerli kodlar: PATI10, PETLEBI50, HOSGELDIN, APP250)`
      }
    }
    if (match.minSubtotal && subtotal.value < match.minSubtotal) {
      return {
        ok: false,
        message: `${match.code} kuponu ${match.minSubtotal.toLocaleString('tr-TR')} TL ve üzeri siparişlerde geçerlidir.`
      }
    }
    appliedCoupon.value = match
    couponCode.value = normalized
    persist()
    return { ok: true, message: `${match.code} uygulandı (${match.label})!` }
  }

  function removeCoupon(): void {
    appliedCoupon.value = null
    couponCode.value = ''
    persist()
  }

  function closeAddToCartDrawer(): void {
    addToCartDrawerOpen.value = false
  }

  function setItemsFromCloud(remoteItems: CartItem[]): void {
    items.value = remoteItems.map(normalizeCartItem)
    if (!import.meta.client) return
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items.value))
    } catch {
      // ignore
    }
  }

  return {
    items,
    couponCode,
    appliedCoupon,
    addToCartDrawerOpen,
    lastAddedItem,
    hydrated,
    totalItems,
    grossSubtotal,
    subtotal,
    cartDiscountTotal,
    couponDiscount,
    isFreeShipping,
    shippingFee,
    remainingForFreeShipping,
    finalTotal,
    paraPuanEarned,
    giftItems,
    giftsTotalValue,
    hydrate,
    setItemsFromCloud,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    closeAddToCartDrawer
  }
})
