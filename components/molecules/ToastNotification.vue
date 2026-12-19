<template>
  <transition name="fade">
    <div
      v-if="toast"
      class="ptlb-toast"
      :class="`ptlb-toast--${toast.variant}`"
      role="status"
    >
      <AppIcon :name="toast.variant === 'error' ? 'info' : 'check-circle'" :size="18" />
      <span>{{ toast.message }}</span>
    </div>
  </transition>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { ToastMessage } from '~/types'

defineProps<{
  toast: ToastMessage | null
}>()
</script>

<style scoped>
.ptlb-toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: var(--z-toast);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: var(--ptlb-radius-md);
  background: var(--ptlb-secondary);
  color: var(--ptlb-white);
  font-size: var(--ptlb-text-md);
  font-weight: 500;
  box-shadow: var(--ptlb-shadow-lg);
}
.ptlb-toast--success {
  background: var(--ptlb-price);
}
.ptlb-toast--error {
  background: var(--ptlb-primary);
}
</style>
