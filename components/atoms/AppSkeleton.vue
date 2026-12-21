<template>
  <div
    class="ptlb-skeleton"
    :style="{
      width: typeof width === 'number' ? `${width}px` : width,
      height: typeof height === 'number' ? `${height}px` : height,
      borderRadius: computedRadius
    }"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    width?: string | number
    height?: string | number
    rounded?: boolean
    radius?: string | number
  }>(),
  {
    width: '100%',
    height: 18,
    rounded: false,
    radius: undefined
  }
)

const computedRadius = computed<string>(() => {
  if (props.radius !== undefined) {
    return typeof props.radius === 'number' ? `${props.radius}px` : props.radius
  }
  return props.rounded ? '9999px' : '8px'
})
</script>

<style scoped>
.ptlb-skeleton {
  background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
  background-size: 200% 100%;
  animation: ptlb-shimmer 1.3s infinite linear;
}

@keyframes ptlb-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
