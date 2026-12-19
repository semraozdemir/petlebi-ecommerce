<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Product } from '~/types';
import FavoriteButton from '~/components/molecules/FavoriteButton.vue';
import AppBadge from '~/components/atoms/AppBadge.vue';
import { useFavorites } from '~/composables/useFavorites';
import { useUiStore } from '~/stores/ui';

interface Props {
  product: Product;
}

const props = defineProps<Props>();

const favorites = useFavorites();
const ui = useUiStore();

const images = computed(() => {
  const base = props.product.image;
  const extras = props.product.images && props.product.images.length > 0 ? props.product.images : [base];
  return Array.from(new Set([base, ...extras])).filter(Boolean);
});

const activeIndex = ref(0);
const activeImage = computed(() => images.value[activeIndex.value] || images.value[0] || '');

watch(
  () => props.product.id,
  () => {
    activeIndex.value = 0;
  },
);

function handleToggleFav(): void {
  const added = favorites.toggleFavorite(props.product.id);
  ui.notify(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.', 'info');
}
</script>

<template>
  <div class="ptlb-gallery">
    <div class="ptlb-gallery-stage">
      <div class="ptlb-gallery-badges">
        <AppBadge v-if="product.badges.includes('Çok Satan')" variant="bestseller">Çok Satan</AppBadge>
        <AppBadge v-if="product.badges.includes('Hızlı Teslimat')" variant="fast-delivery">Hızlı Teslimat</AppBadge>
      </div>
      <div class="ptlb-gallery-fav">
        <FavoriteButton :active="favorites.isFavorite(product.id)" @toggle="handleToggleFav" />
      </div>
      <img :src="activeImage" :alt="product.title" class="ptlb-gallery-main" />
    </div>

    <div v-if="images.length > 1" class="ptlb-gallery-thumbs">
      <button
        v-for="(img, idx) in images"
        :key="img + idx"
        type="button"
        class="ptlb-thumb-btn"
        :class="{ 'is-active': idx === activeIndex }"
        @click="activeIndex = idx"
      >
        <img :src="img" :alt="`${product.title} görsel ${idx + 1}`" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.ptlb-gallery {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-gallery-stage {
  position: relative;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
  padding: 24px;
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ptlb-gallery-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
}

.ptlb-gallery-fav {
  position: absolute;
  top: 12px;
  right: 12px;
}

.ptlb-gallery-main {
  max-width: 100%;
  max-height: 340px;
  object-fit: contain;
}

.ptlb-gallery-thumbs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ptlb-thumb-btn {
  width: 64px;
  height: 64px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-white);
  padding: 4px;
  cursor: pointer;
}

.ptlb-thumb-btn.is-active {
  border-color: var(--color-primary);
  border-width: 2px;
}

.ptlb-thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
