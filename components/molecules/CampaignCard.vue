<template>
  <NuxtLink
    :to="campaign.to"
    class="ptlb-cmp-card"
    :style="{ backgroundColor: campaign.bg, borderColor: `${campaign.accent}33` }"
  >
    <div class="ptlb-cmp-card__top">
      <span class="ptlb-cmp-card__badge" :style="{ backgroundColor: campaign.accent }">{{ campaign.badge }}</span>
      <span class="ptlb-cmp-card__exp">{{ campaign.expiry }}</span>
    </div>
    <h3 class="ptlb-cmp-card__title">{{ campaign.title }}</h3>
    <p class="ptlb-cmp-card__desc">{{ campaign.desc }}</p>
    <span class="ptlb-cmp-card__cta" :style="{ color: campaign.accent }">
      Fırsatı İncele →
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Campaign } from '~/types'

defineProps<{
  campaign: Campaign
}>()
</script>

<style scoped>
.ptlb-cmp-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border-radius: var(--ptlb-radius-xl);
  border: 1px solid var(--ptlb-soft-gray-3);
  transition: transform var(--ptlb-transition), box-shadow var(--ptlb-transition);
}
.ptlb-cmp-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--ptlb-shadow-md);
}
.ptlb-cmp-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ptlb-cmp-card__badge {
  color: var(--ptlb-white);
  font-size: var(--ptlb-text-xs);
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--ptlb-radius-pill);
}
.ptlb-cmp-card__exp {
  font-size: var(--ptlb-text-xs);
  font-weight: 600;
  color: var(--ptlb-dark-gray);
}
.ptlb-cmp-card__title {
  font-size: var(--ptlb-text-lg);
  font-weight: 700;
  color: var(--ptlb-body-color);
  line-height: 1.35;
}
.ptlb-cmp-card__desc {
  font-size: var(--ptlb-text-md);
  color: var(--ptlb-dark-gray);
  margin-bottom: auto;
}
.ptlb-cmp-card__cta {
  font-size: var(--ptlb-text-md);
  font-weight: 700;
  margin-top: 4px;
}
</style>
