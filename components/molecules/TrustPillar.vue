<template>
  <div class="ptlb-trust">
    <div class="ptlb-trust__icon">
      <AppIcon :name="icon" :size="24" />
    </div>
    <div class="ptlb-trust__text">
      <h4 class="ptlb-trust__title">{{ title }}</h4>
      <p class="ptlb-trust__desc">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'

defineProps<{
  icon: string
  title: string
  description: string
}>()
</script>

<style scoped>
.ptlb-trust {
  display: flex;
  align-items: center;
  gap: 14px;
}
.ptlb-trust__icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--ptlb-light-gray);
  border: 1px solid var(--ptlb-soft-gray-3);
  color: var(--ptlb-body-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ptlb-trust__title {
  font-size: var(--ptlb-text-base);
  font-weight: 700;
  color: var(--ptlb-body-color);
  margin-bottom: 2px;
}
.ptlb-trust__desc {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
}
</style>
