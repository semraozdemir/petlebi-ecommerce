import { useAuthStore } from '~/stores/auth'

/**
 * Zaten oturum açmış kullanıcıları giriş / kayıt / şifre sıfırlama sayfalarından Hesabım'a yönlendirir.
 */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const authStore = useAuthStore()
  authStore.hydrate()
  if (authStore.isAuthenticated) {
    return navigateTo('/hesabim')
  }
})
