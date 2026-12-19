<template>
  <label class="ptlb-radio" :class="{ 'is-selected': checked }">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="checked"
      class="ptlb-radio__native"
      @change="$emit('select', value)"
    />
    <span class="ptlb-radio__circle">
      <span v-if="checked" class="ptlb-radio__dot" />
    </span>
    <span class="ptlb-radio__label"><slot>{{ label }}</slot></span>
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    value: string
    checked?: boolean
    label?: string
  }>(),
  {
    checked: false,
    label: ''
  }
)

defineEmits<{
  select: [value: string]
}>()
</script>

<style scoped>
.ptlb-radio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: var(--ptlb-text-md);
  color: var(--ptlb-body-color);
}
.ptlb-radio__native {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.ptlb-radio__circle {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 1.5px solid #cccccc;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ptlb-radio.is-selected .ptlb-radio__circle {
  border-color: var(--ptlb-primary);
}
.ptlb-radio__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--ptlb-primary);
}
</style>
