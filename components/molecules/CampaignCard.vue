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
    <div class="ptlb-cmp-card__footer">
      <span class="ptlb-cmp-card__cta" :style="{ color: campaign.accent }">
        Fırsatı İncele →
      </span>
      <button
        v-if="detectedCode"
        type="button"
        class="ptlb-cmp-card__copy"
        :style="{ borderColor: campaign.accent, color: campaign.accent }"
        @click.stop.prevent="$emit('copy-code', detectedCode)"
      >
        Kodu Kopyala: {{ detectedCode }}
      </button>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Campaign } from '~/types'

const props = defineProps<{
  campaign: Campaign
}>()

defineEmits<{
  'copy-code': [code: string]
}>()

const detectedCode = computed<string | null>(() => {
  const hay = `${props.campaign.title} ${props.campaign.desc}`
  const match = hay.match(/\b(PATI10|PETLEBI50|HOSGELDIN|APP250)\b/)
  return match ? match[1] : null
})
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
.ptlb-cmp-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}
.ptlb-cmp-card__cta {
  font-size: var(--ptlb-text-md);
  font-weight: 700;
}
.ptlb-cmp-card__copy {
  padding: 4px 10px;
  border: 1px dashed currentColor;
  border-radius: var(--ptlb-radius-pill);
  background: var(--ptlb-white);
  font-size: var(--ptlb-text-xs);
  font-weight: 700;
  cursor: pointer;
}
.ptlb-cmp-card__copy:hover {
  opacity: 0.85;
}
</style>
