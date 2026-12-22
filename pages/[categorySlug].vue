<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { ApiResponse, CategoryListingPayload, FilterState, SortOptionValue } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import PaginationBar from '~/components/molecules/PaginationBar.vue';
import ListingShell from '~/components/organisms/ListingShell.vue';
import FilterSidebar from '~/components/organisms/FilterSidebar.vue';
import ProductCardGrid from '~/components/organisms/ProductCardGrid.vue';
import CategoryBottomInfo from '~/components/organisms/CategoryBottomInfo.vue';
import MobileFilterDrawer from '~/components/organisms/MobileFilterDrawer.vue';
import { useUiStore } from '~/stores/ui';
import { SORT_OPTIONS } from '~/utils/catalogConstants';
import { getMegaItemImage } from '~/utils/navAndFooter';

definePageMeta({
  layout: 'listing',
  middleware: 'category-alias',
});

const route = useRoute();
const config = useRuntimeConfig();
const ui = useUiStore();
const apiBase = config.public.apiBase;

const categorySlug = computed(() => String(route.params.categorySlug || 'kedi-mamasi'));

const page = ref(1);
const sortBy = ref<SortOptionValue>('recommended');

const filters = reactive<FilterState>({
  brands: [],
  colors: [],
  sizes: [],
  dogBreedSizes: [],
  bedTypes: [],
  extraAttrs: [],
  minPrice: '',
  maxPrice: '',
  pricePreset: '',
  weights: [],
  keyword: '',
  minRating: 0,
});

function resolvePriceBounds(): { minPrice?: number; maxPrice?: number } {
  const minNum = filters.minPrice !== '' ? Number(filters.minPrice) : NaN;
  const maxNum = filters.maxPrice !== '' ? Number(filters.maxPrice) : NaN;
  if (!Number.isNaN(minNum) || !Number.isNaN(maxNum)) {
    return {
      minPrice: !Number.isNaN(minNum) ? minNum : undefined,
      maxPrice: !Number.isNaN(maxNum) ? maxNum : undefined,
    };
  }
  switch (filters.pricePreset) {
    case '0-250':
      return { minPrice: 0, maxPrice: 250 };
    case '250-750':
      return { minPrice: 250, maxPrice: 750 };
    case '750-1500':
      return { minPrice: 750, maxPrice: 1500 };
    case '1500-2500':
      return { minPrice: 1500, maxPrice: 2500 };
    case '2500+':
      return { minPrice: 2500 };
    default:
      return {};
  }
}

const queryParams = computed(() => {
  const bounds = resolvePriceBounds();
  return {
    page: page.value,
    limit: 31,
    sort: sortBy.value,
    brands: filters.brands.length ? filters.brands.join(',') : undefined,
    colors: filters.colors.length ? filters.colors.join(',') : undefined,
    sizes: filters.sizes.length ? filters.sizes.join(',') : undefined,
    dogBreedSizes: filters.dogBreedSizes.length ? filters.dogBreedSizes.join(',') : undefined,
    bedTypes: filters.bedTypes.length ? filters.bedTypes.join(',') : undefined,
    minPrice: bounds.minPrice,
    maxPrice: bounds.maxPrice,
    minRating: filters.minRating > 0 ? filters.minRating : undefined,
    weights: filters.weights.length ? filters.weights.join(',') : undefined,
    keyword: filters.keyword || undefined,
    extraAttrs: filters.extraAttrs.length ? filters.extraAttrs.join(',') : undefined,
  };
});

function applyRouteBrandQuery(): void {
  const rawMarka = route.query.marka;
  if (typeof rawMarka === 'string' && rawMarka.trim()) {
    filters.brands = rawMarka
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

applyRouteBrandQuery();

watch(
  [categorySlug, () => route.query.marka],
  ([nextSlug], [prevSlug]) => {
    page.value = 1;
    if (nextSlug !== prevSlug) {
      clearFilters();
    }
    applyRouteBrandQuery();
  },
);

const { data, pending, error, refresh } = await useAsyncData(
  () => `category-${categorySlug.value}`,
  async () => {
    const res = await $fetch<ApiResponse<CategoryListingPayload>>(
      `${apiBase}/categories/${categorySlug.value}`,
      { query: queryParams.value },
    );
    return res.data;
  },
  {
    watch: [categorySlug, page, sortBy, () => JSON.stringify(filters)],
  },
);

useSeoMeta({
  title: () => (data.value ? `${data.value.title} | Petlebi.com` : 'Kategori | Petlebi.com'),
  description: () =>
    data.value
      ? `${data.value.title} çeşitleri, en uygun fiyatlar ve hızlı kargo ile Petlebi.com'da (${data.value.totalCount} ürün).`
      : 'Petlebi.com online petshop ürün kategorileri.',
  ogTitle: () => (data.value ? `${data.value.title} | Petlebi.com` : 'Kategori | Petlebi.com'),
  ogDescription: () =>
    data.value
      ? `${data.value.title} kategorisinde ${data.value.totalCount} orijinal ürün.`
      : 'Petlebi.com online petshop ürün kategorileri.',
  ogType: 'website',
});

const breadcrumbItems = computed(() => {
  if (data.value?.breadcrumbs?.length) {
    return [{ label: 'Anasayfa', to: '/' }, ...data.value.breadcrumbs];
  }
  return [{ label: 'Anasayfa', to: '/' }, { label: categorySlug.value }];
});

const relatedPills = computed(() => data.value?.relatedTiles || []);

function updateFilters(next: FilterState): void {
  filters.brands = next.brands;
  filters.colors = next.colors;
  filters.sizes = next.sizes;
  filters.dogBreedSizes = next.dogBreedSizes;
  filters.bedTypes = next.bedTypes;
  filters.extraAttrs = next.extraAttrs;
  filters.minPrice = next.minPrice;
  filters.maxPrice = next.maxPrice;
  filters.pricePreset = next.pricePreset;
  filters.weights = next.weights;
  filters.keyword = next.keyword;
  filters.minRating = next.minRating;
  page.value = 1;
}

function clearFilters(): void {
  filters.brands = [];
  filters.colors = [];
  filters.sizes = [];
  filters.dogBreedSizes = [];
  filters.bedTypes = [];
  filters.extraAttrs = [];
  filters.minPrice = '';
  filters.maxPrice = '';
  filters.pricePreset = '';
  filters.weights = [];
  filters.keyword = '';
  filters.minRating = 0;
  page.value = 1;
}

function resolvePillImage(pill: { to: string; title: string; image?: string }): string {
  return pill.image || getMegaItemImage(pill.to.replace(/^\//, '').split('?')[0], pill.title);
}

function toggleBrandStrip(brandSlug: string): void {
  const exists = filters.brands.includes(brandSlug);
  filters.brands = exists
    ? filters.brands.filter((b) => b !== brandSlug)
    : [...filters.brands, brandSlug];
  page.value = 1;
}
</script>

<template>
  <div>
    <div v-if="error" class="ptlb-container ptlb-cat-error">
      <h2>Kategori bulunamadı veya yüklenemedi</h2>
      <p>Aradığınız kategori kaldırılmış olabilir ya da katalog sunucusuna erişilemiyor.</p>
      <div class="ptlb-cat-err-btns">
        <AppButton variant="outline" @click="() => refresh()">Tekrar Dene</AppButton>
        <NuxtLink to="/">
          <AppButton variant="primary">Ana Sayfaya Dön</AppButton>
        </NuxtLink>
      </div>
    </div>

    <ListingShell v-else>
      <template #breadcrumb>
        <BreadcrumbNav :items="breadcrumbItems" />
      </template>

      <template #subcategories>
        <div v-if="relatedPills.length > 0" class="ptlb-rel-strip">
          <NuxtLink
            v-for="pill in relatedPills"
            :key="pill.to"
            :to="pill.to"
            class="ptlb-rel-pill"
            :class="{ 'is-active': pill.to === `/${categorySlug}` }"
          >
            <img
              v-if="resolvePillImage(pill)"
              :src="resolvePillImage(pill)"
              :alt="pill.title"
              class="ptlb-rel-pill__img"
              referrerpolicy="no-referrer"
            />
            <span>{{ pill.title }}</span>
          </NuxtLink>
        </div>
      </template>

      <template #sidebar>
        <FilterSidebar
          :filters="filters"
          :products="data?.allCategoryProducts || data?.products || []"
          :category-slug="categorySlug"
          :sidebar-tree="data?.sidebarTree || []"
          :extra-filter-groups="data?.extraFilterGroups || []"
          :total-count="data?.pagination.total || 0"
          @update:filters="updateFilters"
          @clear-all="clearFilters"
        />
      </template>

      <template #header>
        <div class="ptlb-cat-head">
          <div>
            <h1 class="ptlb-cat-title">
              {{ data?.title || categorySlug }}
              <span class="ptlb-cat-count">({{ data?.pagination.total ?? 0 }} ürün)</span>
            </h1>
          </div>

          <div class="ptlb-cat-controls">
            <button type="button" class="ptlb-mob-filter-btn" @click="ui.openMobileFilter">
              <AppIcon name="sliders" :size="15" />
              <span>Filtrele</span>
            </button>

            <select v-model="sortBy" aria-label="Sıralama seçin" class="ptlb-sort-select" @change="page = 1">
              <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>
        </div>
      </template>

      <template #brand-strip>
        <div v-if="data?.brandStrip && data.brandStrip.length > 0" class="ptlb-brand-strip">
          <button
            v-for="b in data.brandStrip"
            :key="b.slug"
            type="button"
            class="ptlb-brand-chip"
            :class="{ 'is-active': filters.brands.includes(b.slug) }"
            @click="toggleBrandStrip(b.slug)"
          >
            <img v-if="b.logo" :src="b.logo" :alt="b.name" class="ptlb-brand-chip-img" />
            <span v-else>{{ b.name }}</span>
          </button>
        </div>
      </template>

      <template #products>
        <ProductCardGrid
          :products="data?.products || []"
          :loading="pending"
          :show-app-promo-card="page === 1 && (data?.products?.length || 0) >= 6"
          @clear-filters="clearFilters"
        />
      </template>

      <template #pagination>
        <PaginationBar
          v-if="data && data.pagination.totalPages > 1"
          :current-page="data.pagination.page"
          :total-pages="data.pagination.totalPages"
          @change="(p: number) => (page = p)"
        />

        <CategoryBottomInfo
          v-if="data"
          :category-name="data.title"
          :category-slug="categorySlug"
          :products="data.allCategoryProducts || data.products"
        />
      </template>
    </ListingShell>

    <MobileFilterDrawer
      :filters="filters"
      :products="data?.allCategoryProducts || data?.products || []"
      :category-slug="categorySlug"
      :sidebar-tree="data?.sidebarTree || []"
      :extra-filter-groups="data?.extraFilterGroups || []"
      :total-count="data?.pagination.total || 0"
      @update:filters="updateFilters"
      @clear-all="clearFilters"
    />
  </div>
</template>

<style scoped>
.ptlb-cat-error {
  margin: 36px auto;
  padding: 48px 20px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
}

.ptlb-cat-err-btns {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.ptlb-rel-strip {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 0 4px;
  scrollbar-width: none;
}

.ptlb-rel-strip::-webkit-scrollbar {
  display: none;
}

.ptlb-rel-pill {
  flex: 0 0 auto;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 20px;
  padding: 5px 12px 5px 6px;
  font-size: 12.5px;
  color: var(--color-text);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.ptlb-rel-pill__img {
  width: 28px;
  height: 28px;
  object-fit: contain;
  border-radius: 4px;
  mix-blend-mode: multiply;
  flex-shrink: 0;
}

.ptlb-rel-pill.is-active,
.ptlb-rel-pill:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  font-weight: 600;
}

.ptlb-cat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.ptlb-cat-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.ptlb-cat-count {
  font-size: 14px;
  font-weight: 400;
  color: var(--color-text-muted);
}

.ptlb-cat-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ptlb-mob-filter-btn {
  display: none;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-white);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-sort-select {
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 12px;
  font-size: 13px;
  background: var(--color-white);
  font-family: inherit;
}

.ptlb-brand-strip {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin-bottom: 14px;
}

.ptlb-brand-chip {
  flex: 0 0 88px;
  height: 42px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  cursor: pointer;
}

.ptlb-brand-chip.is-active {
  border-color: var(--color-primary);
  box-shadow: 0 2px 6px rgba(226, 7, 20, 0.14);
}

.ptlb-brand-chip-img {
  max-width: 100%;
  max-height: 28px;
  object-fit: contain;
}

@media (max-width: 960px) {
  .ptlb-mob-filter-btn {
    display: inline-flex;
  }
}
</style>
