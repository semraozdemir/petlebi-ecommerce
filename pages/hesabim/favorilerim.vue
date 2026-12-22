<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useCatalogStore } from '~/stores/catalog';
import { useFavoritesStore } from '~/stores/favorites';

const favorites = useFavorites();
const favoritesStore = useFavoritesStore();
const catalog = useCatalogStore();
const loading = ref(true);

async function loadFavoriteProducts(ids: number[]): Promise<void> {
  if (!ids.length) return;
  await catalog.fetchProductsByIds(ids);
}

onMounted(async () => {
  favoritesStore.hydrate();
  await loadFavoriteProducts(favorites.favoriteIds.value);
  loading.value = false;
});

watch(
  () => favorites.favoriteIds.value,
  (ids) => {
    void loadFavoriteProducts(ids);
  },
  { deep: true },
);

const favoriteProducts = computed(() => {
  const idSet = new Set(favorites.favoriteIds.value);
  return catalog.products.filter((p) => idSet.has(p.id));
});
</script>

<template>
  <div>
    <h2 class="ptlb-acc-sub-h2">Favorilerim ({{ favoriteProducts.length }})</h2>
    <ProductCardGrid
      :products="favoriteProducts"
      :loading="loading"
      empty-title="Favori ürün listeniz boş."
      empty-subtitle="Ürün kartlarındaki kalp ikonuna tıklayarak favorilerinizi kaydedebilirsiniz."
      @clear-filters="$router.push('/cok-satanlar')"
    />
  </div>
</template>

<style scoped>
.ptlb-acc-sub-h2 {
  margin: 0 0 16px;
  font-size: 19px;
}
</style>
