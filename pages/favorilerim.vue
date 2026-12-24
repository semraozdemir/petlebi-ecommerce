<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useCatalogStore } from '~/stores/catalog';
import { useFavoritesStore } from '~/stores/favorites';

definePageMeta({
  middleware: 'auth',
});

useSeoMeta({
  title: 'Favorilerim | Petlebi.com',
});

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
  <div class="ptlb-container ptlb-fav-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Favorilerim' }]" />
    <h1 class="ptlb-fav-title">Favorilerim ({{ favoriteProducts.length }})</h1>

    <div v-if="!loading && catalog.productsByIdsError && !favoriteProducts.length" class="ptlb-fav-err">
      <p>Favori ürünleriniz şu an yüklenemedi. Lütfen tekrar deneyin.</p>
      <AppButton variant="primary" size="sm" @click="retryFavorites">Tekrar Dene</AppButton>
    </div>

    <ProductCardGrid
      v-else
      :products="favoriteProducts"
      :loading="loading"
      empty-title="Henüz favori ürününüz yok."
      empty-subtitle="Beğendiğiniz ürünlerin üzerindeki kalp ikonuna tıklayarak favori listenizi oluşturabilirsiniz."
      @clear-filters="$router.push('/cok-satanlar')"
    />
  </div>
</template>

<style scoped>
.ptlb-fav-page {
  padding: 14px 0 44px;
}

.ptlb-fav-title {
  margin: 14px 0 18px;
  font-size: 22px;
}

.ptlb-fav-err {
  padding: 36px 20px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

.ptlb-fav-err p {
  margin: 0 0 14px;
  color: var(--color-text-muted);
}
</style>
