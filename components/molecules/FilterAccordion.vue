<template>
  <div class="ptlb-filter-acc">
    <button type="button" class="ptlb-filter-acc__head" @click="open = !open">
      <span class="ptlb-filter-acc__title">{{ title }}</span>
      <AppIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="16" class="ptlb-filter-acc__icon" />
    </button>
    <div v-show="open" class="ptlb-filter-acc__body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'

const props = withDefaults(
  defineProps<{
    title: string
    defaultOpen?: boolean
  }>(),
  {
    defaultOpen: true
  }
)

const open = ref<boolean>(props.defaultOpen)
</script>

<style scoped>
.ptlb-filter-acc {
  border-bottom: 1px solid #eeeeee;
  padding: 12px 0;
}
.ptlb-filter-acc:last-child {
  border-bottom: none;
}
.ptlb-filter-acc__head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  text-align: left;
}
.ptlb-filter-acc__icon {
  color: #616161;
}
.ptlb-filter-acc__body {
  margin-top: 10px;
}
</style>
