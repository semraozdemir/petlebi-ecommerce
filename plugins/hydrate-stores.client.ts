import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useOrdersStore } from '~/stores/orders'

/**
 * SSR hidrasyonu tamamlandıktan hemen sonra istemci tarafı kullanıcı verilerini
 * localStorage ve Firebase ile senkronize eder. Böylece SSR/CSR HTML farkı (hydration mismatch) sıfıra iner.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    useAuthStore().hydrate()
    useCartStore().hydrate()
    useFavoritesStore().hydrate()
    useOrdersStore().hydrate()
  })
})
