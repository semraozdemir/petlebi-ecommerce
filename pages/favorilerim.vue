<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useCatalogStore } from '~/stores/catalog';

definePageMeta({
  middleware: 'auth',
});

useSeoMeta({
  title: 'Favorilerim | Petlebi.com',
});

const favorites = useFavorites();
const catalog = useCatalogStore();
const loading = ref(true);

onMounted(async () => {
  await catalog.fetchAllProducts(1500);
  loading.value = false;
});

const favoriteProducts = computed(() => {
  const idSet = new Set(favorites.favoriteIds.value);
  return catalog.products.filter((p) => idSet.has(p.id));
});
</script>

<template>
  <div class="ptlb-container ptlb-fav-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Favorilerim' }]" />
    <h1 class="ptlb-fav-title">Favorilerim ({{ favoriteProducts.length }})</h1>

    <ProductCardGrid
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
</style>
