<template>
  <div class="ptlb-select-wrap">
    <select
      :value="modelValue"
      :aria-label="ariaLabel"
      class="ptlb-select"
      @change="onChange"
    >
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="ptlb-select__arrow"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { SelectOption } from '~/types'

withDefaults(
  defineProps<{
    modelValue?: string | number
    options: SelectOption[]
    ariaLabel?: string
  }>(),
  {
    modelValue: '',
    ariaLabel: 'Seçiniz'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement | null
  emit('update:modelValue', target?.value ?? '')
}
</script>

<style scoped>
.ptlb-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.ptlb-select {
  appearance: none;
  height: 38px;
  padding: 0 34px 0 12px;
  border: 1px solid var(--ptlb-border);
  border-radius: var(--ptlb-radius-sm);
  background: var(--ptlb-white);
  color: var(--ptlb-body-color);
  font-size: var(--ptlb-text-sm);
  font-weight: 500;
  cursor: pointer;
  outline: none;
  min-width: 190px;
}
.ptlb-select:focus {
  border-color: var(--ptlb-primary);
}
.ptlb-select__arrow {
  position: absolute;
  right: 10px;
  pointer-events: none;
  color: var(--ptlb-muted);
}
</style>
