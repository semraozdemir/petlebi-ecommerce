<template>
  <transition name="fade">
    <div
      v-if="isShown"
      class="ptlb-backdrop"
      @click.self="$emit('close')"
    >
      <slot />
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    open?: boolean
    visible?: boolean
  }>(),
  {
    open: false,
    visible: false
  }
)

defineEmits<{
  close: []
}>()

const isShown = computed<boolean>(() => Boolean(props.open || props.visible))
</script>

<style scoped>
.ptlb-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26, 26, 26, 0.48);
  z-index: var(--z-modal);
  backdrop-filter: blur(1px);
}
</style>
