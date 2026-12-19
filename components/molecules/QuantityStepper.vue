<template>
  <div class="ptlb-stepper" :class="`ptlb-stepper--${size}`">
    <button
      type="button"
      class="ptlb-stepper__btn"
      :disabled="modelValue <= min"
      aria-label="Adet azalt"
      @click="$emit('update:modelValue', Math.max(min, modelValue - 1))"
    >
      <AppIcon name="minus" :size="14" />
    </button>
    <span class="ptlb-stepper__val">{{ modelValue }}</span>
    <button
      type="button"
      class="ptlb-stepper__btn"
      :disabled="modelValue >= max"
      aria-label="Adet artır"
      @click="$emit('update:modelValue', Math.min(max, modelValue + 1))"
    >
      <AppIcon name="plus" :size="14" />
    </button>
  </div>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'

withDefaults(
  defineProps<{
    modelValue?: number
    min?: number
    max?: number
    size?: 'sm' | 'md'
  }>(),
  {
    modelValue: 1,
    min: 1,
    max: 20,
    size: 'md'
  }
)

defineEmits<{
  'update:modelValue': [value: number]
}>()
</script>

<style scoped>
.ptlb-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--ptlb-border);
  border-radius: var(--ptlb-radius-pill);
  background: var(--ptlb-white);
  overflow: hidden;
  height: 40px;
}
.ptlb-stepper--sm {
  height: 32px;
}
.ptlb-stepper__btn {
  width: 34px;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-body-color);
  transition: background-color var(--ptlb-transition-fast);
}
.ptlb-stepper__btn:hover:not(:disabled) {
  background: var(--ptlb-light-gray);
  color: var(--ptlb-primary);
}
.ptlb-stepper__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.ptlb-stepper__val {
  min-width: 28px;
  text-align: center;
  font-weight: 600;
  font-size: var(--ptlb-text-base);
}
</style>
