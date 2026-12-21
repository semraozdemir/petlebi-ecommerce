<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ApiResponse, BrandDetailPayload, SortOptionValue } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import PaginationBar from '~/components/molecules/PaginationBar.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { SORT_OPTIONS } from '~/utils/catalogConstants';

definePageMeta({
  layout: 'listing',
});

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const slug = computed(() => String(route.params.slug || ''));
const page = ref(1);
const sortBy = ref<SortOptionValue>('recommended');

watch(slug, () => {
  page.value = 1;
});

const { data, pending, error, refresh } = await useAsyncData(
  () => `brand-${slug.value}`,
  async () => {
    const res = await $fetch<ApiResponse<BrandDetailPayload>>(`${apiBase}/brands/${slug.value}`, {
      query: {
        page: page.value,
        limit: 24,
        sort: sortBy.value,
      },
    });
    return res.data;
  },
  {
    watch: [slug, page, sortBy],
  },
);

useSeoMeta({
  title: () => (data.value ? `${data.value.brand.name} Ürünleri | Petlebi.com` : 'Marka Mağazası | Petlebi.com'),
  description: () =>
    data.value
      ? `${data.value.brand.name} resmi yetkili satıcı ürünleri Petlebi.com'da.`
      : 'Petlebi.com marka mağazası.',
  ogTitle: () => (data.value ? `${data.value.brand.name} | Petlebi.com` : 'Marka Mağazası | Petlebi.com'),
  ogDescription: () =>
    data.value
      ? `${data.value.brand.name} marka ürünleri ve fiyatları.`
      : 'Petlebi.com marka mağazası.',
  ogType: 'website',
});
</script>

<template>
  <div class="ptlb-container ptlb-brand-detail">
    <BreadcrumbNav
      :items="[
        { label: 'Anasayfa', to: '/' },
        { label: 'Markalar', to: '/populer-markalar' },
        { label: data?.brand.name || slug },
      ]"
    />

    <div v-if="error" class="ptlb-bd-err">
      <h2>Marka mağazası bulunamadı</h2>
      <div class="ptlb-bd-btns">
        <AppButton variant="outline" @click="() => refresh()">Tekrar Dene</AppButton>
        <NuxtLink to="/populer-markalar">
          <AppButton variant="primary">Tüm Markalar</AppButton>
        </NuxtLink>
      </div>
    </div>

    <template v-else>
      <div class="ptlb-brand-banner">
        <div class="ptlb-bb-left">
          <img v-if="data?.brand.logo" :src="data.brand.logo" :alt="data.brand.name" class="ptlb-bb-logo" />
          <div>
            <h1>{{ data?.brand.name || slug }}</h1>
            <p>Yetkili Satıcı Güvencesiyle {{ data?.pagination.total ?? 0 }} Ürün</p>
          </div>
        </div>
        <select v-model="sortBy" aria-label="Sıralama" class="ptlb-sort-select" @change="page = 1">
          <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <ProductCardGrid
        :products="data?.products || []"
        :loading="pending"
        @clear-filters="page = 1"
      />

      <PaginationBar
        v-if="data && data.pagination.totalPages > 1"
        :current-page="data.pagination.page"
        :total-pages="data.pagination.totalPages"
        @change="(p: number) => (page = p)"
      />
    </template>
  </div>
</template>

<style scoped>
.ptlb-brand-detail {
  padding-bottom: 40px;
}

.ptlb-brand-banner {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 18px 22px;
  margin: 14px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.ptlb-bb-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ptlb-bb-logo {
  max-width: 96px;
  max-height: 44px;
  object-fit: contain;
}

.ptlb-bb-left h1 {
  margin: 0 0 2px;
  font-size: 21px;
}

.ptlb-bb-left p {
  margin: 0;
  font-size: 13px;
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

.ptlb-bd-err {
  text-align: center;
  padding: 48px 20px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
  margin-top: 16px;
}

.ptlb-bd-btns {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 14px;
}
</style>
