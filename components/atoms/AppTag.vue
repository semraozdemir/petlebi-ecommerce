<template>
  <span class="ptlb-tag" :class="[`ptlb-tag--${variant}`, { 'is-active': active }]">
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'primary' | 'success' | 'info'
    active?: boolean
  }>(),
  {
    variant: 'default',
    active: false
  }
)
</script>

<style scoped>
.ptlb-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  font-size: var(--ptlb-text-sm);
  font-weight: 500;
  border-radius: var(--ptlb-radius-pill);
  border: 1px solid var(--ptlb-border);
  background: var(--ptlb-white);
  color: var(--ptlb-body-color);
  white-space: nowrap;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-tag--primary,
.ptlb-tag.is-active {
  background: var(--ptlb-red-50);
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
}
.ptlb-tag--success {
  background: var(--ptlb-green-soft);
  border-color: var(--ptlb-green-border);
  color: var(--ptlb-price);
}
.ptlb-tag--info {
  background: var(--ptlb-info-soft);
  border-color: #cbd5f0;
  color: var(--ptlb-info);
}
</style>
