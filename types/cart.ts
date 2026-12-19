export interface CartItem {
  id: number
  slug: string
  title: string
  brand: string
  price: number
  oldPrice: number
  cartDiscountPercent: number
  image: string
  weightLabel?: string
  qty: number
}

export interface LastAddedCartItem {
  id: number
  slug: string
  title: string
  price: number
  oldPrice: number
  image: string
  qty: number
}

export type CouponType = 'percent' | 'fixed'

export interface Coupon {
  code: string
  type: CouponType
  value: number
  label: string
}

export interface CouponResult {
  ok: boolean
  message: string
}

export interface CartSummary {
  totalItems: number
  grossSubtotal: number
  subtotal: number
  cartDiscountTotal: number
  couponDiscount: number
  shippingFee: number
  isFreeShipping: boolean
  remainingForFreeShipping: number
  finalTotal: number
  paraPuanEarned: number
}
