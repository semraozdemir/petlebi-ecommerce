<template>
  <section class="ptlb-quick-cats">
    <div class="ptlb-quick-cats__featured">
      <CategoryTile
        v-for="(cat, idx) in featuredCategories"
        :key="cat.id ?? idx"
        :title="cat.title"
        :image="cat.image"
        :to="cat.to"
        variant="featured"
      />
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
        <CategoryTile
          v-for="(cat, idx) in sliderCategories"
          :key="cat.id ?? `sl-${idx}`"
          :title="cat.title"
          :image="cat.image"
          :to="cat.to"
          variant="slider"
        />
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
import CategoryTile from '~/components/molecules/CategoryTile.vue'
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
