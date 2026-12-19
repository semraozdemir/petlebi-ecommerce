<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { CategoryNode, FilterGroup, FilterState, Product } from '~/types';
import AppIcon from '~/components/atoms/AppIcon.vue';
import FilterAccordion from '~/components/molecules/FilterAccordion.vue';
import {
  DEFAULT_PRICE_BUCKETS,
  GENERIC_ATTRIBUTE_GROUPS,
  RATING_THRESHOLD_OPTIONS,
} from '~/utils/catalogConstants';

interface BrandCountOption {
  name: string;
  count: number;
}

interface Props {
  filters: FilterState;
  products: Product[];
  categorySlug: string;
  sidebarTree?: CategoryNode[];
  extraFilterGroups?: FilterGroup[];
  totalCount?: number;
}

const props = withDefaults(defineProps<Props>(), {
  sidebarTree: () => [],
  extraFilterGroups: () => [],
  totalCount: 0,
});

const emit = defineEmits<{
  'update:filters': [next: FilterState];
  'clear-all': [];
}>();

const brandSearch = ref('');
const keywordDraft = ref(props.filters.keyword || '');
const minDraft = ref(props.filters.minPrice !== '' ? String(props.filters.minPrice) : '');
const maxDraft = ref(props.filters.maxPrice !== '' ? String(props.filters.maxPrice) : '');

watch(
  () => props.filters.keyword,
  (val) => {
    keywordDraft.value = val || '';
  },
);

watch(
  () => [props.filters.minPrice, props.filters.maxPrice],
  ([minVal, maxVal]) => {
    minDraft.value = minVal !== '' ? String(minVal) : '';
    maxDraft.value = maxVal !== '' ? String(maxVal) : '';
  },
);

const brandOptions = computed<BrandCountOption[]>(() => {
  const counts = new Map<string, number>();
  for (const prod of props.products) {
    counts.set(prod.brand, (counts.get(prod.brand) || 0) + 1);
  }
  const term = brandSearch.value.trim().toLocaleLowerCase('tr');
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .filter((b) => !term || b.name.toLocaleLowerCase('tr').includes(term))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'tr'));
});

function toggleBrand(brandName: string): void {
  const exists = props.filters.brands.includes(brandName);
  const nextBrands = exists
    ? props.filters.brands.filter((b) => b !== brandName)
    : [...props.filters.brands, brandName];
  emit('update:filters', { ...props.filters, brands: nextBrands });
}

function togglePricePreset(bucketKey: string): void {
  const isSame = props.filters.pricePreset === bucketKey;
  emit('update:filters', {
    ...props.filters,
    pricePreset: isSame ? '' : bucketKey,
    minPrice: '',
    maxPrice: '',
  });
}

function applyManualPrice(): void {
  const minVal = minDraft.value.trim();
  const maxVal = maxDraft.value.trim();
  emit('update:filters', {
    ...props.filters,
    pricePreset: '',
    minPrice: minVal ? Number(minVal) : '',
    maxPrice: maxVal ? Number(maxVal) : '',
  });
}

function toggleRating(val: number): void {
  const nextRating = props.filters.minRating === val ? 0 : val;
  emit('update:filters', { ...props.filters, minRating: nextRating });
}

function toggleWeight(label: string): void {
  const exists = props.filters.weights.includes(label);
  const nextWeights = exists
    ? props.filters.weights.filter((w) => w !== label)
    : [...props.filters.weights, label];
  emit('update:filters', { ...props.filters, weights: nextWeights });
}

function toggleExtraAttr(label: string): void {
  const exists = props.filters.extraAttrs.includes(label);
  const nextAttrs = exists
    ? props.filters.extraAttrs.filter((a) => a !== label)
    : [...props.filters.extraAttrs, label];
  emit('update:filters', { ...props.filters, extraAttrs: nextAttrs });
}

function applyKeyword(): void {
  emit('update:filters', { ...props.filters, keyword: keywordDraft.value.trim() });
}

const hasActiveFilter = computed(() => {
  return (
    props.filters.brands.length > 0 ||
    Boolean(props.filters.pricePreset) ||
    props.filters.minPrice !== '' ||
    props.filters.maxPrice !== '' ||
    props.filters.minRating > 0 ||
    props.filters.weights.length > 0 ||
    props.filters.extraAttrs.length > 0 ||
    Boolean(props.filters.keyword)
  );
});
</script>

<template>
  <aside class="ptlb-sidebar" aria-label="Ürün filtreleri">
    <div v-if="hasActiveFilter" class="ptlb-clear-bar">
      <span class="ptlb-clear-info">Filtreler Aktif ({{ totalCount }} ürün)</span>
      <button type="button" class="ptlb-clear-btn" @click="$emit('clear-all')">Temizle</button>
    </div>

    <div v-if="sidebarTree.length > 0" class="ptlb-subcat-card">
      <ul class="ptlb-subcat-list">
        <li v-for="node in sidebarTree" :key="node.slug" :class="`is-lvl-${node.level}`">
          <NuxtLink
            :to="`/${node.slug}`"
            class="ptlb-subcat-link"
            :class="{ 'is-active': node.slug === categorySlug }"
          >
            <span>{{ node.name }}</span>
            <span v-if="node.count !== null" class="ptlb-subcat-cnt">({{ node.count }})</span>
            <AppIcon v-if="node.slug === categorySlug" name="check" :size="13" class="ptlb-subcat-chk" />
          </NuxtLink>
        </li>
      </ul>
    </div>

    <FilterAccordion v-if="brandOptions.length > 0" title="Markalar" :default-open="true">
      <div class="ptlb-brand-search">
        <input
          v-model="brandSearch"
          type="text"
          placeholder="Marka Ara"
          class="ptlb-mini-input"
        />
      </div>
      <div class="ptlb-scroll-list">
        <label v-for="b in brandOptions" :key="b.name" class="ptlb-check-row">
          <input
            type="checkbox"
            :checked="filters.brands.includes(b.name)"
            @change="toggleBrand(b.name)"
          />
          <span>{{ b.name }}</span>
          <span class="ptlb-opt-cnt">({{ b.count }})</span>
        </label>
      </div>
    </FilterAccordion>

    <FilterAccordion title="Fiyat Aralığı" :default-open="true">
      <div class="ptlb-price-inputs">
        <input v-model="minDraft" type="number" placeholder="En Düşük" class="ptlb-price-num" />
        <span class="ptlb-price-sep">-</span>
        <input v-model="maxDraft" type="number" placeholder="En Yüksek" class="ptlb-price-num" />
        <button type="button" class="ptlb-price-go" aria-label="Fiyat aralığını uygula" @click="applyManualPrice">
          <AppIcon name="search" :size="14" />
        </button>
      </div>
      <div class="ptlb-bucket-list">
        <label v-for="bucket in DEFAULT_PRICE_BUCKETS" :key="bucket.key" class="ptlb-check-row">
          <input
            type="radio"
            name="price-bucket"
            :checked="filters.pricePreset === bucket.key"
            @change="togglePricePreset(bucket.key)"
          />
          <span>{{ bucket.label }}</span>
        </label>
      </div>
    </FilterAccordion>

    <FilterAccordion title="Kelimeyle Ara" :default-open="true">
      <form class="ptlb-kw-form" @submit.prevent="applyKeyword">
        <input v-model="keywordDraft" type="text" placeholder="Kelime Ara" class="ptlb-mini-input" />
        <button type="submit" class="ptlb-kw-btn" aria-label="Kelimeyle filtrele">
          <AppIcon name="search" :size="14" />
        </button>
      </form>
    </FilterAccordion>

    <FilterAccordion title="Değerlendirme Puanı" :default-open="true">
      <div class="ptlb-bucket-list">
        <label v-for="opt in RATING_THRESHOLD_OPTIONS" :key="opt.value" class="ptlb-check-row">
          <input
            type="checkbox"
            :checked="filters.minRating === opt.value"
            @change="toggleRating(opt.value)"
          />
          <AppIcon name="star-filled" :size="13" color="#f5a623" />
          <span>{{ opt.label }}</span>
        </label>
      </div>
    </FilterAccordion>

    <FilterAccordion
      v-for="grp in GENERIC_ATTRIBUTE_GROUPS"
      :key="grp.key"
      :title="grp.title"
      :default-open="false"
    >
      <div class="ptlb-scroll-list">
        <label v-for="opt in grp.options" :key="opt.label" class="ptlb-check-row">
          <input
            type="checkbox"
            :checked="filters.weights.includes(opt.label)"
            @change="toggleWeight(opt.label)"
          />
          <span>{{ opt.label }}</span>
        </label>
      </div>
    </FilterAccordion>

    <FilterAccordion
      v-for="grp in extraFilterGroups"
      :key="grp.id"
      :title="grp.title"
      :default-open="false"
    >
      <div class="ptlb-scroll-list">
        <label v-for="opt in grp.options" :key="opt.id" class="ptlb-check-row">
          <input
            type="checkbox"
            :checked="filters.extraAttrs.includes(opt.label)"
            @change="toggleExtraAttr(opt.label)"
          />
          <span>{{ opt.label }}</span>
          <span v-if="opt.count" class="ptlb-opt-cnt">({{ opt.count }})</span>
        </label>
      </div>
    </FilterAccordion>
  </aside>
</template>

<style scoped>
.ptlb-sidebar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-clear-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff5f5;
  border: 1px solid #fbd5d5;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
}

.ptlb-clear-info {
  font-weight: 600;
  color: var(--color-text);
}

.ptlb-clear-btn {
  border: none;
  background: none;
  color: var(--color-primary);
  font-weight: 700;
  cursor: pointer;
}

.ptlb-subcat-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 10px 12px;
}

.ptlb-subcat-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.is-lvl-1 {
  padding-left: 8px;
}

.is-lvl-2 {
  padding-left: 16px;
}

.ptlb-subcat-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: var(--color-text);
  text-decoration: none;
  line-height: 1.35;
}

.ptlb-subcat-link:hover {
  color: var(--color-primary);
}

.ptlb-subcat-link.is-active {
  font-weight: 700;
}

.ptlb-subcat-cnt {
  color: var(--color-text-muted);
  font-size: 11.5px;
}

.ptlb-subcat-chk {
  color: var(--color-primary);
}

.ptlb-brand-search {
  margin-bottom: 8px;
}

.ptlb-mini-input {
  width: 100%;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 10px;
  font-size: 12px;
  font-family: inherit;
}

.ptlb-scroll-list {
  max-height: 185px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding-right: 4px;
}

.ptlb-bucket-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ptlb-check-row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: var(--color-text);
  cursor: pointer;
}

.ptlb-opt-cnt {
  color: var(--color-text-muted);
  font-size: 12px;
}

.ptlb-price-inputs {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 10px;
}

.ptlb-price-num {
  width: 0;
  flex: 1;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 8px;
  font-size: 12px;
}

.ptlb-price-sep {
  color: var(--color-text-muted);
}

.ptlb-price-go,
.ptlb-kw-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-bg-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ptlb-kw-form {
  display: flex;
  gap: 6px;
}
</style>
