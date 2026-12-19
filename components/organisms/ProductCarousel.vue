<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Product } from '~/types';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppSkeleton from '~/components/atoms/AppSkeleton.vue';
import ProductCard from '~/components/molecules/ProductCard.vue';
import { useCart } from '~/composables/useCart';
import { useFavorites } from '~/composables/useFavorites';
import { useUiStore } from '~/stores/ui';

interface Props {
  title: string;
  products: Product[];
  viewAllTo?: string;
  viewAllLabel?: string;
  loading?: boolean;
  subtitle?: string;
}

const props = withDefaults(defineProps<Props>(), {
  viewAllTo: '/cok-satanlar',
  viewAllLabel: 'Tümünü Gör',
  loading: false,
  subtitle: '',
});

const cart = useCart();
const favorites = useFavorites();
const ui = useUiStore();

const trackRef = ref<HTMLElement | null>(null);
const scrollPosition = ref(0);

const canScrollPrev = computed(() => scrollPosition.value > 8);

function scrollBy(direction: number): void {
  const el = trackRef.value;
  if (!el) return;
  const amount = Math.max(300, Math.floor(el.clientWidth * 0.78));
  el.scrollBy({ left: direction * amount, behavior: 'smooth' });
}

function onTrackScroll(): void {
  if (trackRef.value) {
    scrollPosition.value = trackRef.value.scrollLeft;
  }
}

function handleAddToCart(product: Product): void {
  cart.addToCart(product, 1, true);
  ui.notify(`${product.brand} sepetinize eklendi.`, 'success');
}

function handleToggleFavorite(productId: number): void {
  const added = favorites.toggleFavorite(productId);
  ui.notify(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.', 'info');
}

function handleQuickView(product: Product): void {
  ui.openDrawer('quickview', product);
}
</script>

<template>
  <section class="ptlb-carousel-sec">
    <div class="ptlb-carousel-head">
      <div>
        <h2 class="ptlb-carousel-title">{{ title }}</h2>
        <p v-if="subtitle" class="ptlb-carousel-sub">{{ subtitle }}</p>
      </div>
      <div class="ptlb-carousel-controls">
        <NuxtLink v-if="viewAllTo" :to="viewAllTo" class="ptlb-carousel-all">
          <span>{{ viewAllLabel }}</span>
          <AppIcon name="chevron-right" :size="14" />
        </NuxtLink>
        <div class="ptlb-carousel-arrows">
          <button
            type="button"
            class="ptlb-arrow-btn"
            aria-label="Önceki ürünler"
            :disabled="!canScrollPrev"
            @click="scrollBy(-1)"
          >
            <AppIcon name="chevron-left" :size="16" />
          </button>
          <button
            type="button"
            class="ptlb-arrow-btn"
            aria-label="Sonraki ürünler"
            @click="scrollBy(1)"
          >
            <AppIcon name="chevron-right" :size="16" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="ptlb-carousel-grid-skeleton">
      <div v-for="n in 5" :key="n" class="ptlb-skel-card">
        <AppSkeleton width="100%" height="180px" radius="8px" />
        <AppSkeleton width="85%" height="16px" radius="4px" />
        <AppSkeleton width="50%" height="14px" radius="4px" />
        <AppSkeleton width="100%" height="36px" radius="6px" />
      </div>
    </div>

    <div
      v-else
      ref="trackRef"
      class="ptlb-carousel-track"
      @scroll.passive="onTrackScroll"
    >
      <div v-for="prod in products" :key="prod.id" class="ptlb-carousel-item">
        <ProductCard
          :product="prod"
          :is-favorite="favorites.isFavorite(prod.id)"
          @add-to-cart="handleAddToCart"
          @toggle-favorite="handleToggleFavorite"
          @quick-view="handleQuickView"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.ptlb-carousel-sec {
  margin: 28px 0;
}

.ptlb-carousel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.ptlb-carousel-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
}

.ptlb-carousel-sub {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-carousel-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ptlb-carousel-all {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
}

.ptlb-carousel-all:hover {
  text-decoration: underline;
}

.ptlb-carousel-arrows {
  display: flex;
  gap: 6px;
}

.ptlb-arrow-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  color: var(--color-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ptlb-arrow-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ptlb-arrow-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.ptlb-carousel-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 64px) / 5);
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-bottom: 4px;
}

.ptlb-carousel-track::-webkit-scrollbar {
  display: none;
}

.ptlb-carousel-item {
  scroll-snap-align: start;
  display: flex;
}

.ptlb-carousel-item > * {
  width: 100%;
}

.ptlb-carousel-grid-skeleton {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.ptlb-skel-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (max-width: 1120px) {
  .ptlb-carousel-track {
    grid-auto-columns: calc((100% - 48px) / 4);
  }
  .ptlb-carousel-grid-skeleton {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 820px) {
  .ptlb-carousel-track {
    grid-auto-columns: calc((100% - 16px) / 2);
  }
  .ptlb-carousel-grid-skeleton {
    grid-template-columns: repeat(2, 1fr);
  }
  .ptlb-carousel-title {
    font-size: 17px;
  }
}
</style>
