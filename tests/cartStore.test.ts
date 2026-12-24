import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE, useCartStore } from '../stores/cart'
import type { Product } from '../types'

const sampleFood: Product = {
  id: 101,
  slug: 'test-kedi-mamasi',
  title: 'Test Kısırlaştırılmış Kedi Maması 4 kg',
  brand: 'Royal Canin',
  brandSlug: 'royal-canin',
  petType: 'kedi',
  categorySlug: 'kedi-mamasi',
  subCategorySlug: 'kisirlastirilmis-kedi-mamasi',
  weightKg: 4,
  weightLabel: '4 kg',
  price: 500,
  oldPrice: 600,
  cartDiscountPercent: 17,
  rating: 4.9,
  reviewCount: 42,
  badges: ['Çok Satan'],
  images: ['/img/test.jpg'],
  image: '/img/test.jpg'
}

describe('useCartStore pricing, shipping, and coupons', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds items, updates shipping threshold, and calculates Para Puan (%4)', () => {
    const cart = useCartStore()
    cart.addItem(sampleFood, 1, false)

    expect(cart.totalItems).toBe(1)
    expect(cart.subtotal).toBe(500)
    expect(cart.isFreeShipping).toBe(false)
    expect(cart.shippingFee).toBe(STANDARD_SHIPPING_FEE)
    expect(cart.remainingForFreeShipping).toBe(FREE_SHIPPING_THRESHOLD - 500)
    expect(cart.finalTotal).toBe(500 + STANDARD_SHIPPING_FEE)
    expect(cart.paraPuanEarned).toBe(20)

    cart.updateQty(sampleFood.id, 2)
    expect(cart.subtotal).toBe(1000)
    expect(cart.isFreeShipping).toBe(true)
    expect(cart.shippingFee).toBe(0)
    expect(cart.remainingForFreeShipping).toBe(0)
  })

  it('validates PATI10 percent coupon and APP250 minimum subtotal guard', () => {
    const cart = useCartStore()
    cart.addItem(sampleFood, 2, false)

    const invalidMin = cart.applyCoupon('app250')
    expect(invalidMin.ok).toBe(false)

    const validPercent = cart.applyCoupon('pati10')
    expect(validPercent.ok).toBe(true)
    expect(cart.couponDiscount).toBe(100)
    expect(cart.finalTotal).toBe(900)
    expect(cart.paraPuanEarned).toBe(36)

    cart.removeCoupon()
    expect(cart.couponDiscount).toBe(0)
  })
})
