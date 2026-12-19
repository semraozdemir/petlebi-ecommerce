import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import type { CouponResult, Product } from '~/types'

export function useCart() {
  const cartStore = useCartStore()
  const uiStore = useUiStore()
  const {
    items,
    couponCode,
    appliedCoupon,
    addToCartDrawerOpen,
    lastAddedItem,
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
    giftsTotalValue
  } = storeToRefs(cartStore)

  function addToCart(product: Product, qty = 1, openDrawer = true): void {
    cartStore.addItem(product, qty, openDrawer)
    uiStore.notify(`${product.title} sepete eklendi!`)
  }

  function applyCouponWithToast(code: string): CouponResult {
    const res = cartStore.applyCoupon(code)
    uiStore.notify(res.message, res.ok ? 'success' : 'error')
    return res
  }

  return {
    items,
    couponCode,
    appliedCoupon,
    addToCartDrawerOpen,
    lastAddedItem,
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
    addToCart,
    updateQty: cartStore.updateQty,
    removeItem: cartStore.removeItem,
    clearCart: cartStore.clearCart,
    applyCoupon: applyCouponWithToast,
    removeCoupon: cartStore.removeCoupon,
    closeAddToCartDrawer: cartStore.closeAddToCartDrawer
  }
}
