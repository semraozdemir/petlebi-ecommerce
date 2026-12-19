<script setup lang="ts">
import { ref } from 'vue';
import type { Brand } from '~/types';
import AppIcon from '~/components/atoms/AppIcon.vue';
import BrandTile from '~/components/molecules/BrandTile.vue';

interface Props {
  title?: string;
  brands: Brand[];
}

withDefaults(defineProps<Props>(), {
  title: 'Popüler Markalar',
});

const trackRef = ref<HTMLElement | null>(null);

function scrollTrack(dir: number): void {
  const el = trackRef.value;
  if (!el) return;
  el.scrollBy({ left: dir * 420, behavior: 'smooth' });
}
</script>

<template>
  <section class="ptlb-brands-sec">
    <div class="ptlb-brands-head">
      <h2 class="ptlb-brands-title">{{ title }}</h2>
      <div class="ptlb-brands-actions">
        <NuxtLink to="/populer-markalar" class="ptlb-brands-all">
          <span>Tüm Markalar</span>
          <AppIcon name="chevron-right" :size="14" />
        </NuxtLink>
        <button type="button" class="ptlb-brand-arrow" aria-label="Önceki markalar" @click="scrollTrack(-1)">
          <AppIcon name="chevron-left" :size="16" />
        </button>
        <button type="button" class="ptlb-brand-arrow" aria-label="Sonraki markalar" @click="scrollTrack(1)">
          <AppIcon name="chevron-right" :size="16" />
        </button>
      </div>
    </div>

    <div ref="trackRef" class="ptlb-brands-track">
      <div v-for="brand in brands" :key="brand.slug" class="ptlb-brands-slide">
        <BrandTile :brand="brand" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.ptlb-brands-sec {
  margin: 28px 0;
}

.ptlb-brands-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.ptlb-brands-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
}

.ptlb-brands-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ptlb-brands-all {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  margin-right: 4px;
}

.ptlb-brand-arrow {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.ptlb-brand-arrow:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ptlb-brands-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 72px) / 7);
  gap: 12px;
  overflow-x: auto;
  scrollbar-width: none;
}

.ptlb-brands-track::-webkit-scrollbar {
  display: none;
}

.ptlb-brands-slide {
  display: flex;
}

.ptlb-brands-slide > * {
  width: 100%;
}

@media (max-width: 1024px) {
  .ptlb-brands-track {
    grid-auto-columns: calc((100% - 48px) / 5);
  }
}

@media (max-width: 640px) {
  .ptlb-brands-track {
    grid-auto-columns: calc((100% - 16px) / 3);
  }
}
</style>
