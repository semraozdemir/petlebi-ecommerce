import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useAuthStore } from './auth'

const FAVORITES_STORAGE_KEY = 'petlebi_favorites_v2'

interface StoredFavorites {
  favoriteIds: number[]
  priceAlerts: number[]
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref<number[]>([101, 109])
  const priceAlerts = ref<number[]>([])
  const hydrated = ref<boolean>(false)

  const count = computed<number>(() => favoriteIds.value.length)

  function persist(): void {
    if (!import.meta.client) return
    try {
      const payload: StoredFavorites = {
        favoriteIds: favoriteIds.value,
        priceAlerts: priceAlerts.value
      }
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore
    }
    const authStore = useAuthStore()
    if (authStore.user?.uid) {
      useFirebaseDb().syncFavorites(authStore.user.uid, favoriteIds.value, priceAlerts.value).catch(() => {})
    }
  }

  function hydrate(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredFavorites>
        if (Array.isArray(parsed.favoriteIds)) favoriteIds.value = parsed.favoriteIds
        if (Array.isArray(parsed.priceAlerts)) priceAlerts.value = parsed.priceAlerts
      }
    } catch {
      // ignore
    }
  }

  function isFavorite(productId: number): boolean {
    return favoriteIds.value.includes(productId)
  }

  function toggleFavorite(productId: number): boolean {
    if (!hydrated.value) hydrate()
    if (favoriteIds.value.includes(productId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== productId)
      persist()
      return false
    }
    favoriteIds.value.push(productId)
    persist()
    return true
  }

  function isPriceAlertActive(productId: number): boolean {
    return priceAlerts.value.includes(productId)
  }

  function togglePriceAlert(productId: number): boolean {
    if (!hydrated.value) hydrate()
    if (priceAlerts.value.includes(productId)) {
      priceAlerts.value = priceAlerts.value.filter((id) => id !== productId)
      persist()
      return false
    }
    priceAlerts.value.push(productId)
    persist()
    return true
  }

  function setFromCloud(ids: number[], alerts: number[]): void {
    favoriteIds.value = ids
    priceAlerts.value = alerts
    if (!import.meta.client) return
    try {
      const payload: StoredFavorites = {
        favoriteIds: favoriteIds.value,
        priceAlerts: priceAlerts.value
      }
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore
    }
  }

  return {
    favoriteIds,
    priceAlerts,
    count,
    hydrated,
    hydrate,
    setFromCloud,
    isFavorite,
    toggleFavorite,
    isPriceAlertActive,
    togglePriceAlert
  }
})
