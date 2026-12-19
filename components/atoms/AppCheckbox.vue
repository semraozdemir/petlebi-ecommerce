<template>
  <label class="ptlb-check" :class="{ 'ptlb-check--checked': modelValue }">
    <input
      :type="type"
      :checked="modelValue"
      :name="name || undefined"
      class="ptlb-check__native"
      @change="onChange"
    />
    <span class="ptlb-check__box" :class="{ 'ptlb-check__box--radio': type === 'radio' }">
      <svg
        v-if="modelValue && type === 'checkbox'"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span v-else-if="modelValue && type === 'radio'" class="ptlb-check__dot" />
    </span>
    <span class="ptlb-check__text">
      <slot>{{ label }}</slot>
      <span v-if="count !== null && count !== undefined" class="ptlb-check__count">({{ count }})</span>
    </span>
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    count?: number | string | null
    type?: 'checkbox' | 'radio'
    name?: string
  }>(),
  {
    modelValue: false,
    label: '',
    count: null,
    type: 'checkbox',
    name: ''
  }
)

const emit = defineEmits<{
  'update:modelValue': [checked: boolean]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement | null
  emit('update:modelValue', Boolean(target?.checked))
}
</script>

<style scoped>
.ptlb-check {
  display: inline-flex;
  align-items: flex-start;
  gap: 7px;
  cursor: pointer;
  user-select: none;
  font-size: 13px;
  color: #333333;
  line-height: 1.4;
}
.ptlb-check__native {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.ptlb-check__box {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
  border-radius: 3px;
  border: 1.5px solid #cccccc;
  background: var(--ptlb-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-white);
  transition: all var(--ptlb-transition-fast);
}
.ptlb-check__box--radio {
  border-radius: 50%;
}
.ptlb-check--checked .ptlb-check__box {
  background: var(--ptlb-primary);
  border-color: var(--ptlb-primary);
}
.ptlb-check--checked .ptlb-check__box--radio {
  background: var(--ptlb-white);
}
.ptlb-check__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ptlb-primary);
}
.ptlb-check__count {
  color: var(--ptlb-gray);
  font-size: var(--ptlb-text-sm);
  margin-left: 4px;
}
</style>
