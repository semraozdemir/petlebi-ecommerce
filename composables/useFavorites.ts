import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'

export function useFavorites() {
  const favoritesStore = useFavoritesStore()
  const uiStore = useUiStore()
  const { favoriteIds, priceAlerts, count } = storeToRefs(favoritesStore)

  function toggleFavoriteWithToast(productId: number): boolean {
    const added = favoritesStore.toggleFavorite(productId)
    uiStore.notify(added ? 'Ürün favorilerinize eklendi!' : 'Ürün favorilerinizden çıkarıldı.', added ? 'success' : 'info')
    return added
  }

  function togglePriceAlertWithToast(productId: number): boolean {
    const active = favoritesStore.togglePriceAlert(productId)
    uiStore.notify(
      active ? 'Fiyat düşünce size bildirim gönderilecek.' : 'Fiyat alarmı kapatıldı.',
      active ? 'success' : 'info'
    )
    return active
  }

  return {
    favoriteIds,
    priceAlerts,
    count,
    isFavorite: favoritesStore.isFavorite,
    isPriceAlertActive: favoritesStore.isPriceAlertActive,
    toggleFavorite: toggleFavoriteWithToast,
    togglePriceAlert: togglePriceAlertWithToast
  }
}
