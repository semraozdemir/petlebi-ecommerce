<template>
  <NuxtLink
    :to="to"
    class="ptlb-cat-tile"
    :class="[
      `ptlb-cat-tile--${resolvedVariant}`,
      { 'ptlb-cat-tile--compact': resolvedVariant === 'compact' }
    ]"
  >
    <div class="ptlb-cat-tile__img-wrap">
      <img :src="image" :alt="title" loading="lazy" referrerpolicy="no-referrer" class="ptlb-cat-tile__img" />
    </div>
    <span class="ptlb-cat-tile__label" :class="{ 'line-clamp-2': resolvedVariant !== 'featured' }">{{ title }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    title: string
    image: string
    to: RouteLocationRaw
    compact?: boolean
    variant?: 'featured' | 'slider' | 'compact'
  }>(),
  {
    compact: false,
    variant: undefined
  }
)

const resolvedVariant = computed<'featured' | 'slider' | 'compact'>(() => {
  if (props.variant) return props.variant
  return props.compact ? 'compact' : 'slider'
})
</script>

<style scoped>
.ptlb-cat-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-cat-tile__img-wrap {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-light-gray);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 1px solid transparent;
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-cat-tile:hover .ptlb-cat-tile__img-wrap {
  border-color: var(--ptlb-soft-gray-3);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-cat-tile__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform var(--ptlb-transition);
}
.ptlb-cat-tile__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ptlb-body-color);
  line-height: 1.32;
}
.ptlb-cat-tile:hover .ptlb-cat-tile__label {
  color: var(--ptlb-primary);
}
.ptlb-cat-tile--featured {
  gap: 10px;
}
.ptlb-cat-tile--featured .ptlb-cat-tile__img-wrap {
  padding: 16px;
}
.ptlb-cat-tile--featured:hover .ptlb-cat-tile__img {
  transform: scale(1.04);
}
.ptlb-cat-tile--featured .ptlb-cat-tile__label {
  font-size: var(--ptlb-text-base);
  font-weight: 600;
  line-height: 1.3;
}
.ptlb-cat-tile--slider {
  flex: 0 0 118px;
  scroll-snap-align: start;
}
.ptlb-cat-tile--slider .ptlb-cat-tile__img-wrap {
  width: 118px;
  height: 118px;
}
.ptlb-cat-tile--slider:hover .ptlb-cat-tile__img {
  transform: scale(1.05);
}
.ptlb-cat-tile--compact {
  flex-direction: row;
  padding: 8px 12px;
  border-radius: var(--ptlb-radius-lg);
  border: 1px solid var(--ptlb-soft-gray-3);
  background: var(--ptlb-white);
  min-width: 170px;
  text-align: left;
}
.ptlb-cat-tile--compact .ptlb-cat-tile__img-wrap {
  width: 44px;
  height: 44px;
  padding: 6px;
  flex-shrink: 0;
  border-radius: var(--ptlb-radius-md);
}
</style>
