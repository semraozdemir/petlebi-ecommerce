<template>
  <span class="ptlb-badge" :class="[`ptlb-badge--${variant}`, { 'ptlb-badge--pill': pill }]">
    <slot />
  </span>
</template>

<script setup lang="ts">
export type BadgeVariant =
  | 'bestseller'
  | 'fast-delivery'
  | 'free-shipping'
  | 'new'
  | 'discount'
  | 'verified'
  | 'gain'
  | 'neutral'

withDefaults(
  defineProps<{
    variant?: BadgeVariant
    pill?: boolean
  }>(),
  {
    variant: 'neutral',
    pill: true
  }
)
</script>

<style scoped>
.ptlb-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  font-size: var(--ptlb-text-xs);
  font-weight: 600;
  line-height: 1.45;
  border-radius: var(--ptlb-radius-xs);
  white-space: nowrap;
}
.ptlb-badge--pill {
  border-radius: var(--ptlb-radius-pill);
}
.ptlb-badge--bestseller {
  background-color: var(--ptlb-color-orange);
  color: var(--ptlb-white);
}
.ptlb-badge--fast-delivery {
  background-color: var(--ptlb-green-soft);
  color: var(--ptlb-price);
  border: 1px solid var(--ptlb-green-border);
}
.ptlb-badge--free-shipping {
  background-color: #eef3f0;
  color: var(--ptlb-dark-gray);
}
.ptlb-badge--new {
  background-color: var(--ptlb-primary);
  color: var(--ptlb-white);
  font-size: 10.5px;
  padding: 1px 7px;
}
.ptlb-badge--discount {
  background-color: var(--ptlb-red-50);
  color: var(--ptlb-primary);
}
.ptlb-badge--verified {
  background-color: var(--ptlb-info-soft);
  color: var(--ptlb-info);
}
.ptlb-badge--gain {
  background-color: var(--ptlb-green-soft);
  color: var(--ptlb-price);
  font-weight: 700;
}
.ptlb-badge--neutral {
  background-color: var(--ptlb-color-light-gray);
  color: var(--ptlb-dark-gray);
}
</style>
