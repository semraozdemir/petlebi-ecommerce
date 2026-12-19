<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Product } from '~/types';
import AppIcon from '~/components/atoms/AppIcon.vue';
import { formatPrice } from '~/utils/formatters';

interface Props {
  categoryName: string;
  categorySlug: string;
  products: Product[];
}

const props = defineProps<Props>();

const openIndex = ref<number | null>(null);

function toggle(idx: number): void {
  openIndex.value = openIndex.value === idx ? null : idx;
}

const topBrands = computed<string[]>(() => {
  const counts = new Map<string, number>();
  for (const p of props.products) {
    counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name]) => name);
});

const bestSellingProducts = computed<Product[]>(() => {
  return [...props.products]
    .sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
    .slice(0, 5);
});

const mostViewedProducts = computed<Product[]>(() => {
  return [...props.products]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviewCount || 0) - (a.reviewCount || 0))
    .slice(0, 5);
});

const cheapestProducts = computed<Product[]>(() => {
  return [...props.products].sort((a, b) => a.price - b.price).slice(0, 5);
});

const expensiveProducts = computed<Product[]>(() => {
  return [...props.products].sort((a, b) => b.price - a.price).slice(0, 5);
});

const minPriceText = computed(() => {
  const first = cheapestProducts.value[0];
  return first ? formatPrice(first.price) : '0 TL';
});

const maxPriceText = computed(() => {
  const first = expensiveProducts.value[0];
  return first ? formatPrice(first.price) : '0 TL';
});
</script>

<template>
  <section v-if="products.length > 0" class="ptlb-cat-bottom">
    <div class="ptlb-qa-accordions">
      <div class="ptlb-qa-item">
        <button type="button" class="ptlb-qa-trigger" @click="toggle(0)">
          <span>En Çok İncelenen {{ categoryName }} Markaları Hangileridir?</span>
          <AppIcon :name="openIndex === 0 ? 'chevron-up' : 'chevron-down'" :size="16" />
        </button>
        <div v-if="openIndex === 0" class="ptlb-qa-panel">
          <ol class="ptlb-rank-list">
            <li v-for="(brand, i) in topBrands" :key="brand">
              <span class="ptlb-rank-num">{{ i + 1 }}</span>
              <span>{{ brand }}</span>
            </li>
          </ol>
        </div>
      </div>

      <div class="ptlb-qa-item">
        <button type="button" class="ptlb-qa-trigger" @click="toggle(1)">
          <span>En Çok Satan {{ categoryName }} Ürünleri</span>
          <AppIcon :name="openIndex === 1 ? 'chevron-up' : 'chevron-down'" :size="16" />
        </button>
        <div v-if="openIndex === 1" class="ptlb-qa-panel">
          <ol class="ptlb-prod-rank-list">
            <li v-for="(p, i) in bestSellingProducts" :key="p.id">
              <span class="ptlb-rank-num">{{ i + 1 }}</span>
              <NuxtLink :to="`/urun/${p.slug}`" class="ptlb-rank-link">{{ p.title }}</NuxtLink>
              <strong class="ptlb-rank-price">{{ formatPrice(p.price) }}</strong>
            </li>
          </ol>
        </div>
      </div>

      <div class="ptlb-qa-item">
        <button type="button" class="ptlb-qa-trigger" @click="toggle(2)">
          <span>En Çok İncelenen {{ categoryName }} Ürünleri Hangileridir?</span>
          <AppIcon :name="openIndex === 2 ? 'chevron-up' : 'chevron-down'" :size="16" />
        </button>
        <div v-if="openIndex === 2" class="ptlb-qa-panel">
          <ol class="ptlb-prod-rank-list">
            <li v-for="(p, i) in mostViewedProducts" :key="p.id">
              <span class="ptlb-rank-num">{{ i + 1 }}</span>
              <NuxtLink :to="`/urun/${p.slug}`" class="ptlb-rank-link">{{ p.title }}</NuxtLink>
              <strong class="ptlb-rank-price">{{ formatPrice(p.price) }}</strong>
            </li>
          </ol>
        </div>
      </div>

      <div class="ptlb-qa-item">
        <button type="button" class="ptlb-qa-trigger" @click="toggle(3)">
          <span>{{ categoryName }} Fiyatları Ne Kadar?</span>
          <AppIcon :name="openIndex === 3 ? 'chevron-up' : 'chevron-down'" :size="16" />
        </button>
        <div v-if="openIndex === 3" class="ptlb-qa-panel">
          <p class="ptlb-price-intro">
            Güncel verilere göre en ucuz {{ categoryName }} <strong>{{ minPriceText }}</strong>, en pahalı
            {{ categoryName }} <strong>{{ maxPriceText }}</strong> seviyesindedir.
          </p>
          <p class="ptlb-sub-heading">En Ucuz 5 {{ categoryName }}:</p>
          <ol class="ptlb-prod-rank-list">
            <li v-for="(p, i) in cheapestProducts" :key="'cheap-' + p.id">
              <span class="ptlb-rank-num">{{ i + 1 }}</span>
              <NuxtLink :to="`/urun/${p.slug}`" class="ptlb-rank-link">{{ p.title }}</NuxtLink>
              <strong class="ptlb-rank-price">{{ formatPrice(p.price) }}</strong>
            </li>
          </ol>
          <p class="ptlb-sub-heading">En Pahalı 5 {{ categoryName }}:</p>
          <ol class="ptlb-prod-rank-list">
            <li v-for="(p, i) in expensiveProducts" :key="'exp-' + p.id">
              <span class="ptlb-rank-num">{{ i + 1 }}</span>
              <NuxtLink :to="`/urun/${p.slug}`" class="ptlb-rank-link">{{ p.title }}</NuxtLink>
              <strong class="ptlb-rank-price">{{ formatPrice(p.price) }}</strong>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <div class="ptlb-seo-copy">
      <h3>{{ categoryName }}</h3>
      <p>
        Petlebi.com üzerinden dostunuzun yaşına, ırkına ve günlük ihtiyaçlarına en uygun
        <strong>{{ categoryName.toLowerCase() }}</strong> çeşitlerini inceleyebilir; yetkili satıcı
        güvencesiyle %100 orijinal ürünlere avantajlı fiyatlarla ulaşabilirsiniz.
      </p>
      <h3>{{ categoryName }} Fiyatları</h3>
      <p>
        {{ categoryName }} fiyatları; marka, paket gramajı, üretim materyali ve ürün özelliklerine göre
        değişiklik göstermektedir. Sepette indirim kampanyaları ve gerçek kullanıcı yorumları sayesinde
        bütçenize ve evcil dostunuza en uygun ürünü kolayca seçebilirsiniz.
      </p>
    </div>
  </section>
</template>

<style scoped>
.ptlb-cat-bottom {
  margin-top: 28px;
}

.ptlb-qa-accordions {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  overflow: hidden;
}

.ptlb-qa-item + .ptlb-qa-item {
  border-top: 1px solid var(--color-border);
}

.ptlb-qa-trigger {
  width: 100%;
  border: none;
  background: var(--color-white);
  padding: 15px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.ptlb-qa-panel {
  padding: 0 18px 18px;
  font-size: 13px;
  color: var(--color-text);
}

.ptlb-rank-list,
.ptlb-prod-rank-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ptlb-rank-list li,
.ptlb-prod-rank-list li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ptlb-rank-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-bg-soft);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ptlb-rank-link {
  flex: 1;
  color: var(--color-text);
  text-decoration: none;
}

.ptlb-rank-link:hover {
  color: var(--color-primary);
}

.ptlb-rank-price {
  color: var(--color-accent-green);
}

.ptlb-sub-heading {
  margin: 14px 0 8px;
  font-weight: 700;
}

.ptlb-price-intro {
  margin: 0 0 10px;
}

.ptlb-seo-copy {
  margin-top: 22px;
  color: var(--color-text);
  font-size: 13.5px;
  line-height: 1.65;
}

.ptlb-seo-copy h3 {
  font-size: 15px;
  font-weight: 700;
  margin: 14px 0 6px;
}
</style>
