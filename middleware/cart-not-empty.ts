import { useCartStore } from '~/stores/cart'

/**
 * Sepet boşken /odeme sayfasına doğrudan erişilmesini engeller ve kullanıcıyı /sepet'e yönlendirir.
 */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cartStore = useCartStore()
  cartStore.hydrate()
  if (cartStore.items.length === 0) {
    return navigateTo('/sepet')
  }
})
