<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ApiResponse, PaginationMeta, Product, SortOptionValue } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import PaginationBar from '~/components/molecules/PaginationBar.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { SORT_OPTIONS } from '~/utils/catalogConstants';

definePageMeta({
  layout: 'listing',
});

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const page = ref(1);
const sortBy = ref<SortOptionValue>('popular');

const { data, pending, error, refresh } = await useAsyncData(
  'bestsellers-list',
  async () => {
    const res = await $fetch<ApiResponse<Product[]> & { meta?: PaginationMeta }>(
      `${apiBase}/products`,
      {
        query: {
          sort: sortBy.value,
          page: page.value,
          limit: 24,
        },
      },
    );
    return res;
  },
  {
    watch: [page, sortBy],
  },
);

useSeoMeta({
  title: 'Çok Satan Ürünler | Petlebi.com',
  description: 'Petlebi.com kullanıcılarının en çok tercih ettiği kedi, köpek, kuş ve kemirgen ürünleri.',
  ogTitle: 'Çok Satan Ürünler | Petlebi.com',
  ogDescription: 'Petlebi.com kullanıcılarının en çok tercih ettiği evcil hayvan ürünleri.',
  ogType: 'website',
});

const products = computed(() => data.value?.data || []);
const meta = computed(() => data.value?.meta || { page: 1, limit: 24, total: 0, totalPages: 1 });
</script>

<template>
  <div class="ptlb-container ptlb-best-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Çok Satanlar' }]" />

    <div class="ptlb-best-head">
      <div>
        <h1>Çok Satanlar <span class="ptlb-cnt">({{ meta.total }} ürün)</span></h1>
        <p>Kullanıcılarımızın en sık sipariş ettiği popüler evcil hayvan ürünleri</p>
      </div>
      <select v-model="sortBy" aria-label="Sıralama" class="ptlb-sort-select" @change="page = 1">
        <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </div>

    <div v-if="error" class="ptlb-err-box">
      <p>Çok satan ürünler yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <ProductCardGrid v-else :products="products" :loading="pending" @clear-filters="page = 1" />

    <PaginationBar
      v-if="meta.totalPages > 1"
      :current-page="meta.page"
      :total-pages="meta.totalPages"
      @change="(p: number) => (page = p)"
    />
  </div>
</template>

<style scoped>
.ptlb-best-page {
  padding-bottom: 36px;
}

.ptlb-best-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  margin: 14px 0 20px;
}

.ptlb-best-head h1 {
  margin: 0 0 4px;
  font-size: 22px;
}

.ptlb-best-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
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
