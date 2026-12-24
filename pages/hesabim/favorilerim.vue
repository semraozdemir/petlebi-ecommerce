<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useCatalogStore } from '~/stores/catalog';
import { useFavoritesStore } from '~/stores/favorites';

const favorites = useFavorites();
const favoritesStore = useFavoritesStore();
const catalog = useCatalogStore();
const loading = ref(true);

async function loadFavoriteProducts(ids: number[]): Promise<void> {
  if (!ids.length) {
    catalog.productsByIdsError = null;
    return;
  }
  loading.value = true;
  await catalog.fetchProductsByIds(ids);
  loading.value = false;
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

function retryFavorites(): void {
  void loadFavoriteProducts(favorites.favoriteIds.value);
}
</script>

<template>
  <div>
    <h2 class="ptlb-acc-sub-h2">Favorilerim ({{ favoriteProducts.length }})</h2>

    <div v-if="!loading && catalog.productsByIdsError && !favoriteProducts.length" class="ptlb-acc-fav-err">
      <p>Favori ürünler yüklenirken bir sorun oluştu.</p>
      <AppButton variant="primary" size="sm" @click="retryFavorites">Tekrar Dene</AppButton>
    </div>

    <ProductCardGrid
      v-else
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

.ptlb-acc-fav-err {
  padding: 32px 20px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

.ptlb-acc-fav-err p {
  margin: 0 0 12px;
  color: var(--color-text-muted);
}
</style>
