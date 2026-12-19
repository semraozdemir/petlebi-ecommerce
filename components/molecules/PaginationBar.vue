<template>
  <nav v-if="totalPages > 1" class="ptlb-pagination" aria-label="Sayfalama">
    <button
      type="button"
      class="ptlb-pagination__btn"
      :disabled="currentPage <= 1"
      aria-label="Önceki sayfa"
      @click="$emit('change', currentPage - 1)"
    >
      «
    </button>

    <template v-for="(item, idx) in visiblePages" :key="`${item}-${idx}`">
      <span v-if="item === '...'" class="ptlb-pagination__dots">...</span>
      <button
        v-else
        type="button"
        class="ptlb-pagination__btn"
        :class="{ 'ptlb-pagination__btn--active': item === currentPage }"
        @click="$emit('change', Number(item))"
      >
        {{ item }}
      </button>
    </template>

    <button
      type="button"
      class="ptlb-pagination__btn"
      :disabled="currentPage >= totalPages"
      aria-label="Sonraki sayfa"
      @click="$emit('change', currentPage + 1)"
    >
      »
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    currentPage?: number
    totalPages?: number
  }>(),
  {
    currentPage: 1,
    totalPages: 1
  }
)

defineEmits<{
  change: [page: number]
}>()

const visiblePages = computed<Array<number | '...'>>(() => {
  const total = props.totalPages
  const cur = props.currentPage
  if (total <= 9) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const pages: Array<number | '...'> = [1]
  if (cur > 4) pages.push('...')
  const start = Math.max(2, cur - 2)
  const end = Math.min(total - 1, cur + 2)
  for (let i = start; i <= end; i++) pages.push(i)
  if (cur < total - 3) pages.push('...')
  pages.push(total)
  return pages
})
</script>

<style scoped>
.ptlb-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
  margin-bottom: 12px;
}
.ptlb-pagination__btn {
  min-width: 32px;
  height: 34px;
  padding: 0 10px;
  border-radius: 5px;
  border: 2px solid #e8e8e8;
  background: #ffffff;
  color: #1a1a1a;
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}
.ptlb-pagination__btn:hover:not(:disabled) {
  background: #e31e24;
  border-color: #e31e24;
  color: #ffffff;
}
.ptlb-pagination__btn--active {
  background: #e31e24;
  border-color: #e31e24;
  color: #ffffff;
  font-weight: 600;
}
.ptlb-pagination__btn:disabled {
  background: #f4f4f4;
  border-color: #f4f4f4;
  color: #888888;
  cursor: default;
  pointer-events: none;
}
.ptlb-pagination__dots {
  color: #888888;
  font-size: 14px;
  padding: 0 2px;
}
</style>
