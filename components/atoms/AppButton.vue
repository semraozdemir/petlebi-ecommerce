<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="ptlb-btn"
    :class="[
      `ptlb-btn--${variant}`,
      `ptlb-btn--${size}`,
      {
        'ptlb-btn--pill': pill,
        'ptlb-btn--block': block,
        'ptlb-btn--disabled': disabled || loading
      }
    ]"
  >
    <slot name="prefix" />
    <span class="ptlb-btn__label"><slot /></span>
    <slot name="suffix" />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    class="ptlb-btn"
    :class="[
      `ptlb-btn--${variant}`,
      `ptlb-btn--${size}`,
      {
        'ptlb-btn--pill': pill,
        'ptlb-btn--block': block,
        'ptlb-btn--disabled': disabled || loading
      }
    ]"
  >
    <slot name="prefix" />
    <span class="ptlb-btn__label"><slot /></span>
    <slot name="suffix" />
  </button>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'outline-primary'
  | 'ghost'
  | 'soft'
  | 'success'

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    type?: 'button' | 'submit' | 'reset'
    to?: RouteLocationRaw | null
    pill?: boolean
    block?: boolean
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    to: null,
    pill: false,
    block: false,
    disabled: false,
    loading: false
  }
)
</script>

<style scoped>
.ptlb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
  border-radius: var(--ptlb-radius-sm);
  border: 1px solid transparent;
  transition:
    background-color var(--ptlb-transition-fast),
    border-color var(--ptlb-transition-fast),
    color var(--ptlb-transition-fast),
    transform var(--ptlb-transition-fast);
  white-space: nowrap;
  user-select: none;
  cursor: pointer;
}
.ptlb-btn:active:not(.ptlb-btn--disabled) {
  transform: scale(0.985);
}
.ptlb-btn--xs {
  height: 28px;
  padding: 0 10px;
  font-size: var(--ptlb-text-sm);
}
.ptlb-btn--sm {
  height: 36px;
  padding: 0 14px;
  font-size: var(--ptlb-text-md);
}
.ptlb-btn--md {
  height: 44px;
  padding: 0 20px;
  font-size: var(--ptlb-text-base);
}
.ptlb-btn--lg {
  height: 50px;
  padding: 0 26px;
  font-size: var(--ptlb-text-lg);
}
.ptlb-btn--primary {
  background-color: var(--ptlb-primary);
  color: var(--ptlb-white);
}
.ptlb-btn--primary:hover:not(.ptlb-btn--disabled) {
  background-color: var(--ptlb-primary-hover);
}
.ptlb-btn--secondary {
  background-color: var(--ptlb-secondary);
  color: var(--ptlb-white);
}
.ptlb-btn--secondary:hover:not(.ptlb-btn--disabled) {
  background-color: #333333;
}
.ptlb-btn--outline {
  background-color: var(--ptlb-white);
  border-color: var(--ptlb-border);
  color: var(--ptlb-body-color);
}
.ptlb-btn--outline:hover:not(.ptlb-btn--disabled) {
  border-color: var(--ptlb-body-color);
  background-color: var(--ptlb-light-gray);
}
.ptlb-btn--outline-primary {
  background-color: var(--ptlb-white);
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
}
.ptlb-btn--outline-primary:hover:not(.ptlb-btn--disabled) {
  background-color: var(--ptlb-red-50);
}
.ptlb-btn--soft {
  background-color: var(--ptlb-color-light-gray);
  color: var(--ptlb-body-color);
}
.ptlb-btn--soft:hover:not(.ptlb-btn--disabled) {
  background-color: var(--ptlb-soft-gray-2);
}
.ptlb-btn--success {
  background-color: var(--ptlb-success);
  color: var(--ptlb-white);
}
.ptlb-btn--success:hover:not(.ptlb-btn--disabled) {
  background-color: #084d20;
}
.ptlb-btn--ghost {
  background-color: transparent;
  color: var(--ptlb-body-color);
}
.ptlb-btn--ghost:hover:not(.ptlb-btn--disabled) {
  background-color: var(--ptlb-light-gray);
}
.ptlb-btn--pill {
  border-radius: var(--ptlb-radius-pill);
}
.ptlb-btn--block {
  width: 100%;
}
.ptlb-btn--disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
