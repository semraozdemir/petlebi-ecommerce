<template>
  <section class="ptlb-quick-cats">
    <div class="ptlb-quick-cats__featured">
      <NuxtLink
        v-for="(cat, idx) in featuredCategories"
        :key="cat.id ?? idx"
        :to="cat.to"
        class="ptlb-qcat-big"
      >
        <div class="ptlb-qcat-big__box">
          <img
            :src="cat.image"
            :alt="cat.title"
            loading="lazy"
            referrerpolicy="no-referrer"
            class="ptlb-qcat-big__img"
          />
        </div>
        <span class="ptlb-qcat-big__label">{{ cat.title }}</span>
      </NuxtLink>
    </div>

    <div v-if="sliderCategories.length" class="ptlb-quick-cats__slider">
      <button
        type="button"
        class="ptlb-qcat-arrow ptlb-qcat-arrow--prev"
        aria-label="Önceki kategoriler"
        @click="scroll(-480)"
      >
        <AppIcon name="chevron-left" :size="18" />
      </button>

      <div ref="trackRef" class="ptlb-quick-cats__track no-scrollbar">
        <NuxtLink
          v-for="(cat, idx) in sliderCategories"
          :key="cat.id ?? `sl-${idx}`"
          :to="cat.to"
          class="ptlb-qcat-small"
        >
          <div class="ptlb-qcat-small__box">
            <img
              :src="cat.image"
              :alt="cat.title"
              loading="lazy"
              referrerpolicy="no-referrer"
              class="ptlb-qcat-small__img"
            />
          </div>
          <span class="ptlb-qcat-small__label line-clamp-2">{{ cat.title }}</span>
        </NuxtLink>
      </div>

      <button
        type="button"
        class="ptlb-qcat-arrow ptlb-qcat-arrow--next"
        aria-label="Sonraki kategoriler"
        @click="scroll(480)"
      >
        <AppIcon name="chevron-right" :size="18" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { RelatedCategoryTile } from '~/types'

const props = defineProps<{
  categories: RelatedCategoryTile[]
}>()

const trackRef = ref<HTMLElement | null>(null)

const featuredCategories = computed<RelatedCategoryTile[]>(() => props.categories.slice(0, 6))
const sliderCategories = computed<RelatedCategoryTile[]>(() => props.categories.slice(6))

function scroll(delta: number): void {
  trackRef.value?.scrollBy({ left: delta, behavior: 'smooth' })
}
</script>

<style scoped>
.ptlb-quick-cats {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.ptlb-quick-cats__featured {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.ptlb-qcat-big {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}
.ptlb-qcat-big__box {
  width: 100%;
  aspect-ratio: 1;
  background: var(--ptlb-light-gray);
  border-radius: var(--ptlb-radius-lg);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-qcat-big:hover .ptlb-qcat-big__box {
  border-color: var(--ptlb-soft-gray-3);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-qcat-big__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform var(--ptlb-transition);
}
.ptlb-qcat-big:hover .ptlb-qcat-big__img {
  transform: scale(1.04);
}
.ptlb-qcat-big__label {
  font-size: var(--ptlb-text-base);
  font-weight: 600;
  color: var(--ptlb-body-color);
  line-height: 1.3;
}
.ptlb-qcat-big:hover .ptlb-qcat-big__label {
  color: var(--ptlb-primary);
}
.ptlb-quick-cats__slider {
  position: relative;
}
.ptlb-quick-cats__track {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  padding: 4px 2px 6px;
}
.ptlb-qcat-small {
  flex: 0 0 118px;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
}
.ptlb-qcat-small__box {
  width: 118px;
  height: 118px;
  background: var(--ptlb-light-gray);
  border-radius: var(--ptlb-radius-lg);
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-qcat-small:hover .ptlb-qcat-small__box {
  border-color: var(--ptlb-soft-gray-3);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-qcat-small__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform var(--ptlb-transition);
}
.ptlb-qcat-small:hover .ptlb-qcat-small__img {
  transform: scale(1.05);
}
.ptlb-qcat-small__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ptlb-body-color);
  line-height: 1.32;
}
.ptlb-qcat-small:hover .ptlb-qcat-small__label {
  color: var(--ptlb-primary);
}
.ptlb-qcat-arrow {
  position: absolute;
  top: 44px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-3);
  color: var(--ptlb-body-color);
  box-shadow: var(--ptlb-shadow-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-qcat-arrow:hover {
  background: var(--ptlb-primary);
  border-color: var(--ptlb-primary);
  color: var(--ptlb-white);
}
.ptlb-qcat-arrow--prev {
  left: -14px;
}
.ptlb-qcat-arrow--next {
  right: -14px;
}
@media (max-width: 960px) {
  .ptlb-quick-cats__featured {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 640px) {
  .ptlb-quick-cats__featured {
    grid-template-columns: repeat(2, 1fr);
  }
  .ptlb-qcat-arrow {
    display: none;
  }
}
</style>
