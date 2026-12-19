<template>
  <hr class="ptlb-divider" :style="{ margin: `${spacing}px 0` }" />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    spacing?: number
  }>(),
  {
    spacing: 16
  }
)
</script>

<style scoped>
.ptlb-divider {
  border: 0;
  border-top: 1px solid var(--ptlb-soft-gray-2);
  width: 100%;
}
</style>
