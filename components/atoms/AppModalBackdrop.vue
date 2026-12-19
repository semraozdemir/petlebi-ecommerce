<template>
  <transition name="fade">
    <div
      v-if="visible"
      class="ptlb-backdrop"
      aria-hidden="true"
      @click="$emit('close')"
    />
  </transition>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    visible?: boolean
  }>(),
  {
    visible: false
  }
)

defineEmits<{
  close: []
}>()
</script>

<style scoped>
.ptlb-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26, 26, 26, 0.48);
  z-index: var(--z-backdrop);
  backdrop-filter: blur(1px);
}
</style>
