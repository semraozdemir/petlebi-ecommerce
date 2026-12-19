<template>
  <nav class="ptlb-breadcrumb" aria-label="Sayfa konumu">
    <ol class="ptlb-breadcrumb__list">
      <li class="ptlb-breadcrumb__item">
        <NuxtLink to="/" class="ptlb-breadcrumb__home" aria-label="Ana Sayfa">
          <AppIcon name="home" :size="14" />
          <span v-if="showBrandText">petlebi.com</span>
        </NuxtLink>
      </li>
      <li v-for="(crumb, idx) in items" :key="idx" class="ptlb-breadcrumb__item">
        <AppIcon name="chevron-right" :size="13" class="ptlb-breadcrumb__sep" />
        <NuxtLink
          v-if="crumb.to && idx < items.length - 1"
          :to="crumb.to"
          class="ptlb-breadcrumb__link"
        >
          {{ crumb.label }}
        </NuxtLink>
        <span v-else class="ptlb-breadcrumb__current">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { CategoryBreadcrumb } from '~/types'

withDefaults(
  defineProps<{
    items?: CategoryBreadcrumb[]
    showBrandText?: boolean
  }>(),
  {
    items: () => [],
    showBrandText: false
  }
)
</script>

<style scoped>
.ptlb-breadcrumb {
  padding: 14px 0 12px;
}
.ptlb-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
}
.ptlb-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ptlb-breadcrumb__home {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ptlb-muted);
}
.ptlb-breadcrumb__home:hover,
.ptlb-breadcrumb__link:hover {
  color: var(--ptlb-primary);
}
.ptlb-breadcrumb__sep {
  color: var(--ptlb-soft-gray-4);
}
.ptlb-breadcrumb__current {
  color: var(--ptlb-body-color);
  font-weight: 500;
}
</style>
