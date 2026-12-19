import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ActiveDrawerState, DrawerPayload, DrawerType, ToastMessage, ToastVariant } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const showAppBanner = ref<boolean>(true)
  const showCookieBar = ref<boolean>(true)
  const mobileMenuOpen = ref<boolean>(false)
  const mobileFilterOpen = ref<boolean>(false)
  const activeDrawer = ref<ActiveDrawerState | null>(null)
  const toast = ref<ToastMessage | null>(null)
  let toastTimer: ReturnType<typeof setTimeout> | null = null

  function dismissAppBanner(): void {
    showAppBanner.value = false
  }

  function dismissCookieBar(): void {
    showCookieBar.value = false
  }

  function openMobileMenu(): void {
    mobileMenuOpen.value = true
  }

  function closeMobileMenu(): void {
    mobileMenuOpen.value = false
  }

  function openMobileFilter(): void {
    mobileFilterOpen.value = true
  }

  function closeMobileFilter(): void {
    mobileFilterOpen.value = false
  }

  function openDrawer(type: DrawerType, payload: DrawerPayload = null): void {
    activeDrawer.value = { type, payload }
  }

  function closeDrawer(): void {
    activeDrawer.value = null
  }

  function notify(message: string, variant: ToastVariant = 'success'): void {
    toast.value = { message, variant, id: Date.now() }
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast.value = null
    }, 3200)
  }

  return {
    showAppBanner,
    showCookieBar,
    mobileMenuOpen,
    mobileFilterOpen,
    activeDrawer,
    toast,
    dismissAppBanner,
    dismissCookieBar,
    openMobileMenu,
    closeMobileMenu,
    openMobileFilter,
    closeMobileFilter,
    openDrawer,
    closeDrawer,
    notify
  }
})
