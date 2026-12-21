<template>
  <div class="ptlb-rating" :class="`ptlb-rating--${size}`">
    <div class="ptlb-rating__stars" :aria-label="`${rating} üzerinden 5 yıldız`">
      <div class="ptlb-rating__bg">
        <svg
          v-for="i in 5"
          :key="`bg-${i}`"
          :width="starPx"
          :height="starPx"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
      <div class="ptlb-rating__fg" :style="{ width: `${fillPercent}%` }">
        <svg
          v-for="i in 5"
          :key="`fg-${i}`"
          :width="starPx"
          :height="starPx"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
    </div>
    <span v-if="showScore" class="ptlb-rating__score">{{ formatRating(rating) }}</span>
    <span v-if="resolvedCount !== null && resolvedCount !== undefined" class="ptlb-rating__count">
      {{ detailed ? `| ${resolvedCount} Değerlendirme` : `(${resolvedCount})` }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatRating } from '~/utils/formatters'

const props = withDefaults(
  defineProps<{
    rating?: number
    reviewCount?: number | string | null
    count?: number | string | null
    size?: 'sm' | 'md' | 'lg'
    showScore?: boolean
    detailed?: boolean
  }>(),
  {
    rating: 4.8,
    reviewCount: null,
    count: null,
    size: 'sm',
    showScore: true,
    detailed: false
  }
)

const resolvedCount = computed<number | string | null>(() => props.reviewCount ?? props.count ?? null)

const starPx = computed<number>(() => (props.size === 'lg' ? 18 : props.size === 'md' ? 15 : 13))
const fillPercent = computed<number>(() => Math.min(100, Math.max(0, (props.rating / 5) * 100)))
</script>

<style scoped>
.ptlb-rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  line-height: 1;
}
.ptlb-rating__stars {
  position: relative;
  display: inline-flex;
  width: fit-content;
}
.ptlb-rating__bg,
.ptlb-rating__fg {
  display: inline-flex;
  gap: 1px;
}
.ptlb-rating__bg {
  color: #e0e0e0;
}
.ptlb-rating__fg {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  white-space: nowrap;
  color: var(--ptlb-star);
}
.ptlb-rating__score {
  font-size: var(--ptlb-text-sm);
  font-weight: 600;
  color: var(--ptlb-body-color);
}
.ptlb-rating__count {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-gray);
}
.ptlb-rating--lg .ptlb-rating__score {
  font-size: var(--ptlb-text-lg);
}
</style>
