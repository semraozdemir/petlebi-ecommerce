import { useAuthStore } from '~/stores/auth'

/**
 * Giriş gerektiren hesap, ödeme ve sipariş onay sayfaları için rota koruması.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const authStore = useAuthStore()
  authStore.hydrate()
  if (!authStore.isAuthenticated) {
    return navigateTo(`/giris?redirect=${encodeURIComponent(to.fullPath)}`)
  }
})
