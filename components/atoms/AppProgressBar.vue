<template>
  <div class="ptlb-progress" :style="{ height: `${height}px` }">
    <div
      class="ptlb-progress__bar"
      :style="{ width: `${clamped}%`, backgroundColor: color }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    percent?: number
    value?: number
    color?: string
    height?: number
  }>(),
  {
    percent: undefined,
    value: undefined,
    color: 'var(--ptlb-primary)',
    height: 8
  }
)

const clamped = computed<number>(() => {
  const raw = props.percent ?? props.value ?? 0
  return Math.min(100, Math.max(0, raw))
})
</script>

<style scoped>
.ptlb-progress {
  width: 100%;
  background-color: var(--ptlb-soft-gray-2);
  border-radius: var(--ptlb-radius-pill);
  overflow: hidden;
}
.ptlb-progress__bar {
  height: 100%;
  border-radius: var(--ptlb-radius-pill);
  transition: width 0.35s ease;
}
</style>
