<template>
  <span
    class="ptlb-spinner"
    :style="{ width: `${size}px`, height: `${size}px` }"
    role="status"
    aria-label="Yükleniyor"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  {
    size: 24
  }
)
</script>

<style scoped>
.ptlb-spinner {
  display: inline-block;
  border: 2.5px solid var(--ptlb-soft-gray-2);
  border-top-color: var(--ptlb-primary);
  border-radius: 50%;
  animation: ptlb-spin 0.75s linear infinite;
}

@keyframes ptlb-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
