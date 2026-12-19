<template>
  <NuxtLink :to="to" class="ptlb-cat-tile" :class="{ 'ptlb-cat-tile--compact': compact }">
    <div class="ptlb-cat-tile__img-wrap">
      <img :src="image" :alt="title" loading="lazy" referrerpolicy="no-referrer" class="ptlb-cat-tile__img" />
    </div>
    <span class="ptlb-cat-tile__label line-clamp-2">{{ title }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

withDefaults(
  defineProps<{
    title: string
    image: string
    to: RouteLocationRaw
    compact?: boolean
  }>(),
  {
    compact: false
  }
)
</script>

<style scoped>
.ptlb-cat-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  padding: 10px 8px;
  border-radius: var(--ptlb-radius-lg);
  border: 1px solid transparent;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-cat-tile:hover {
  border-color: var(--ptlb-soft-gray-3);
  background: var(--ptlb-white);
  box-shadow: var(--ptlb-shadow-sm);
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
  padding: 10px;
}
.ptlb-cat-tile__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform var(--ptlb-transition);
}
.ptlb-cat-tile:hover .ptlb-cat-tile__img {
  transform: scale(1.05);
}
.ptlb-cat-tile__label {
  font-size: var(--ptlb-text-sm);
  font-weight: 500;
  color: var(--ptlb-body-color);
  line-height: 1.3;
}
.ptlb-cat-tile:hover .ptlb-cat-tile__label {
  color: var(--ptlb-primary);
}
.ptlb-cat-tile--compact {
  flex-direction: row;
  padding: 8px 12px;
  border-color: var(--ptlb-soft-gray-3);
  background: var(--ptlb-white);
  min-width: 170px;
  text-align: left;
}
.ptlb-cat-tile--compact .ptlb-cat-tile__img-wrap {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: var(--ptlb-radius-md);
}
</style>
