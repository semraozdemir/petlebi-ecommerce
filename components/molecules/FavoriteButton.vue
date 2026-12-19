<template>
  <button
    type="button"
    class="ptlb-fav-btn"
    :class="{ 'ptlb-fav-btn--active': active, 'ptlb-fav-btn--lg': size === 'lg' }"
    :aria-label="active ? 'Favorilerden çıkar' : 'Favorilere ekle'"
    @click.stop.prevent="$emit('toggle')"
  >
    <AppIcon :name="active ? 'heart-filled' : 'heart'" :size="size === 'lg' ? 18 : 15" />
  </button>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'

withDefaults(
  defineProps<{
    active?: boolean
    size?: 'md' | 'lg'
  }>(),
  {
    active: false,
    size: 'md'
  }
)

defineEmits<{
  toggle: []
}>()
</script>

<style scoped>
.ptlb-fav-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-2);
  color: var(--ptlb-dark-gray);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: all var(--ptlb-transition-fast);
}
.ptlb-fav-btn--lg {
  width: 38px;
  height: 38px;
}
.ptlb-fav-btn:hover {
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
  transform: scale(1.06);
}
.ptlb-fav-btn--active {
  color: var(--ptlb-primary);
  border-color: var(--ptlb-red-100);
  background: var(--ptlb-red-50);
}
</style>
