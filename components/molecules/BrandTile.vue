<template>
  <NuxtLink
    :to="to || `/marka/${brand.slug}`"
    class="ptlb-brand-tile"
    :class="{ 'ptlb-brand-tile--active': active }"
  >
    <div v-if="brand.logo" class="ptlb-brand-tile__logo-wrap">
      <img
        :src="brand.logo"
        :alt="brand.name"
        loading="lazy"
        referrerpolicy="no-referrer"
        class="ptlb-brand-tile__logo"
      />
    </div>
    <div
      v-else
      class="ptlb-brand-tile__badge"
      :style="{ backgroundColor: brand.color, color: brand.textColor }"
    >
      {{ brand.name }}
    </div>
    <span v-if="showCount" class="ptlb-brand-tile__meta">{{ brand.name }} • {{ brand.count }} ürün</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { Brand } from '~/types'

withDefaults(
  defineProps<{
    brand: Brand
    to?: RouteLocationRaw | null
    showCount?: boolean
    active?: boolean
  }>(),
  {
    to: null,
    showCount: false,
    active: false
  }
)
</script>

<style scoped>
.ptlb-brand-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 12px;
  border-radius: var(--ptlb-radius-lg);
  border: 1px solid var(--ptlb-soft-gray-3);
  background: var(--ptlb-white);
  min-width: 126px;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-brand-tile:hover,
.ptlb-brand-tile--active {
  border-color: var(--ptlb-primary);
  box-shadow: var(--ptlb-shadow-sm);
  transform: translateY(-1px);
}
.ptlb-brand-tile__logo-wrap {
  width: 100%;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ptlb-brand-tile__logo {
  max-height: 42px;
  max-width: 100%;
  object-fit: contain;
}
.ptlb-brand-tile__badge {
  width: 100%;
  padding: 8px 10px;
  border-radius: var(--ptlb-radius-md);
  text-align: center;
  font-size: var(--ptlb-text-sm);
  font-weight: 700;
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ptlb-brand-tile__meta {
  font-size: var(--ptlb-text-xs);
  color: var(--ptlb-gray);
  text-align: center;
}
</style>
