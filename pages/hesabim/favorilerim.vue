<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useCatalogStore } from '~/stores/catalog';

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
