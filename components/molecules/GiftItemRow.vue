<template>
  <div class="ptlb-gift-row">
    <img :src="gift.image" :alt="gift.title" referrerpolicy="no-referrer" class="ptlb-gift-row__img" />
    <div class="ptlb-gift-row__info">
      <span class="ptlb-gift-row__title">{{ gift.title }}</span>
      <span class="ptlb-gift-row__val">{{ formatPrice(gift.value) }} değerinde</span>
    </div>
    <AppBadge variant="gain">HEDİYE</AppBadge>
  </div>
</template>

<script setup lang="ts">
import AppBadge from '~/components/atoms/AppBadge.vue'
import type { ProductGift } from '~/types'
import { formatPrice } from '~/utils/formatters'

defineProps<{
  gift: ProductGift
}>()
</script>

<style scoped>
.ptlb-gift-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--ptlb-radius-md);
  background: var(--ptlb-light-gray);
}
.ptlb-gift-row__img {
  width: 44px;
  height: 44px;
  object-fit: contain;
  border-radius: var(--ptlb-radius-sm);
  background: var(--ptlb-white);
  padding: 3px;
}
.ptlb-gift-row__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ptlb-gift-row__title {
  font-size: var(--ptlb-text-md);
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-gift-row__val {
  font-size: var(--ptlb-text-xs);
  color: var(--ptlb-muted);
}
</style>
