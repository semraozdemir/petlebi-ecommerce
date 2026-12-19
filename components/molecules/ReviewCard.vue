<template>
  <article class="ptlb-review">
    <div class="ptlb-review__top">
      <div class="ptlb-review__author-wrap">
        <AppRatingStars :rating="review.rating" :show-score="false" size="sm" />
        <strong class="ptlb-review__author">{{ review.author }}</strong>
        <AppBadge v-if="review.hasPhoto" variant="verified">
          <AppIcon name="camera" :size="11" /> Fotoğraflı
        </AppBadge>
      </div>
      <span class="ptlb-review__date">{{ review.date }}</span>
    </div>

    <p class="ptlb-review__text">{{ review.text }}</p>

    <div class="ptlb-review__bottom">
      <span class="ptlb-review__verified">
        <AppIcon name="check-circle" :size="13" /> Onaylı Petlebi Müşterisi
      </span>
      <button
        type="button"
        class="ptlb-review__helpful"
        :class="{ 'ptlb-review__helpful--active': voted }"
        @click="toggleVote"
      >
        Faydalı ({{ helpfulCount }})
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppRatingStars from '~/components/atoms/AppRatingStars.vue'
import AppBadge from '~/components/atoms/AppBadge.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import type { ProductReview } from '~/types'

const props = defineProps<{
  review: ProductReview
}>()

const voted = ref<boolean>(false)
const helpfulCount = ref<number>(props.review.helpful || 0)

function toggleVote(): void {
  voted.value = !voted.value
  helpfulCount.value += voted.value ? 1 : -1
}
</script>

<style scoped>
.ptlb-review {
  padding: 16px;
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-white);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ptlb-review__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.ptlb-review__author-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ptlb-review__author {
  font-size: var(--ptlb-text-md);
  color: var(--ptlb-body-color);
}
.ptlb-review__date {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-gray);
}
.ptlb-review__text {
  font-size: var(--ptlb-text-base);
  color: var(--ptlb-dark-gray);
  line-height: 1.55;
}
.ptlb-review__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--ptlb-text-sm);
}
.ptlb-review__verified {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ptlb-price);
  font-weight: 500;
}
.ptlb-review__helpful {
  padding: 4px 10px;
  border-radius: var(--ptlb-radius-pill);
  border: 1px solid var(--ptlb-soft-gray-3);
  color: var(--ptlb-muted);
  font-size: var(--ptlb-text-xs);
  font-weight: 500;
}
.ptlb-review__helpful:hover,
.ptlb-review__helpful--active {
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
  background: var(--ptlb-red-50);
}
</style>
