<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ApiResponse, PaginationMeta, Product, SortOptionValue } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import PaginationBar from '~/components/molecules/PaginationBar.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { SORT_OPTIONS } from '~/utils/catalogConstants';

definePageMeta({
  layout: 'listing',
});

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const searchTerm = computed(() => String(route.query.q || '').trim());
const page = ref(1);
const sortBy = ref<SortOptionValue>('recommended');

watch(searchTerm, () => {
  page.value = 1;
});

const { data, pending, error, refresh } = await useAsyncData(
  () => `search-${searchTerm.value}`,
  async () => {
    return $fetch<ApiResponse<Product[]> & { meta?: PaginationMeta }>(`${apiBase}/search`, {
      query: {
        q: searchTerm.value,
        sort: sortBy.value,
        page: page.value,
        limit: 24,
      },
    });
  },
  {
    watch: [searchTerm, page, sortBy],
  },
);

useSeoMeta({
  title: () => (searchTerm.value ? `"${searchTerm.value}" Arama Sonuçları | Petlebi.com` : 'Ürün Arama | Petlebi.com'),
  description: 'Petlebi.com ürün arama sonuçları.',
  ogTitle: () => (searchTerm.value ? `"${searchTerm.value}" Arama Sonuçları | Petlebi.com` : 'Ürün Arama | Petlebi.com'),
  ogDescription: 'Petlebi.com ürün kataloğu arama sonuçları.',
  ogType: 'website',
});

const products = computed(() => data.value?.data || []);
const meta = computed(() => data.value?.meta || { page: 1, limit: 24, total: 0, totalPages: 1 });

function resetSearch(): void {
  router.push('/cok-satanlar');
}
</script>

<template>
  <div class="ptlb-container ptlb-search-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Arama Sonuçları' }]" />

    <div class="ptlb-search-head">
      <div>
        <h1>
          <template v-if="searchTerm">"{{ searchTerm }}" için sonuçlar</template>
          <template v-else>Tüm Ürünlerde Arama</template>
          <span class="ptlb-cnt">({{ meta.total }} ürün)</span>
        </h1>
      </div>

      <select v-model="sortBy" aria-label="Sıralama" class="ptlb-sort-select" @change="page = 1">
        <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </div>

    <div v-if="error" class="ptlb-err-box">
      <p>Arama sonuçları yüklenirken bir hata oluştu.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <ProductCardGrid
      v-else
      :products="products"
      :loading="pending"
      empty-title="Aradığınız kelimeyle eşleşen ürün bulunamadı."
      empty-subtitle="Farklı bir anahtar kelime deneyebilir veya çok satanları inceleyebilirsiniz."
      @clear-filters="resetSearch"
    />

    <PaginationBar
      v-if="meta.totalPages > 1"
      :current-page="meta.page"
      :total-pages="meta.totalPages"
      @change="(p: number) => (page = p)"
    />
  </div>
</template>

<style scoped>
.ptlb-search-page {
  padding-bottom: 36px;
}

.ptlb-search-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 14px 0 20px;
}

.ptlb-search-head h1 {
  margin: 0;
  font-size: 20px;
}

.ptlb-cnt {
  font-size: 14px;
  font-weight: 400;
  color: var(--color-text-muted);
}

.ptlb-sort-select {
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 12px;
  font-family: inherit;
  font-size: 13px;
}

.ptlb-err-box {
  padding: 40px 20px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}
</style>
