<template>
  <div class="ptlb-cart-row">
    <NuxtLink :to="`/urun/${item.slug}`" class="ptlb-cart-row__thumb">
      <img :src="item.image" :alt="item.title" referrerpolicy="no-referrer" />
    </NuxtLink>

    <div class="ptlb-cart-row__info">
      <NuxtLink :to="`/urun/${item.slug}`" class="ptlb-cart-row__title">
        {{ item.title }}
      </NuxtLink>

      <div class="ptlb-cart-row__badges">
        <AppBadge v-if="savings > 0" variant="gain">Kazancın {{ formatPrice(savings) }}</AppBadge>
        <AppBadge v-if="item.cartDiscountPercent" variant="fast-delivery">
          Sepette %{{ item.cartDiscountPercent }} indirimli
        </AppBadge>
      </div>

      <div class="ptlb-cart-row__actions">
        <QuantityStepper
          :model-value="item.qty"
          size="sm"
          @update:model-value="$emit('update-qty', $event)"
        />
        <button type="button" class="ptlb-cart-row__del" @click="$emit('remove')">
          <AppIcon name="trash" :size="15" /> Sil
        </button>
        <FavoriteButton :active="isFavorite" @toggle="$emit('toggle-favorite', item.id)" />
      </div>
    </div>

    <div class="ptlb-cart-row__price">
      <span v-if="item.oldPrice && item.oldPrice > item.price" class="ptlb-cart-row__old">
        {{ formatPrice(item.oldPrice * item.qty) }}
      </span>
      <strong class="ptlb-cart-row__current">
        {{ formatPrice(item.price * item.qty) }}
      </strong>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppBadge from '~/components/atoms/AppBadge.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import QuantityStepper from './QuantityStepper.vue'
import FavoriteButton from './FavoriteButton.vue'
import type { CartItem } from '~/types'
import { formatPrice } from '~/utils/formatters'

const props = withDefaults(
  defineProps<{
    item: CartItem
    isFavorite?: boolean
  }>(),
  {
    isFavorite: false
  }
)

defineEmits<{
  'update-qty': [qty: number]
  remove: []
  'toggle-favorite': [productId: number]
}>()

const savings = computed<number>(() => {
  const diff = (props.item.oldPrice || props.item.price) - props.item.price
  return diff > 0 ? diff * props.item.qty : 0
})
</script>

<style scoped>
.ptlb-cart-row {
  display: grid;
  grid-template-columns: 92px 1fr auto;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-lg);
  background: var(--ptlb-white);
  align-items: center;
}
.ptlb-cart-row__thumb {
  width: 92px;
  height: 92px;
  background: var(--ptlb-light-gray);
  border-radius: var(--ptlb-radius-md);
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ptlb-cart-row__thumb img {
  max-height: 100%;
  object-fit: contain;
}
.ptlb-cart-row__info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.ptlb-cart-row__title {
  font-size: var(--ptlb-text-base);
  font-weight: 600;
  color: var(--ptlb-body-color);
  line-height: 1.35;
}
.ptlb-cart-row__title:hover {
  color: var(--ptlb-primary);
}
.ptlb-cart-row__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ptlb-cart-row__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 2px;
}
.ptlb-cart-row__del {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
}
.ptlb-cart-row__del:hover {
  color: var(--ptlb-primary);
}
.ptlb-cart-row__price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  white-space: nowrap;
}
.ptlb-cart-row__old {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-gray);
  text-decoration: line-through;
}
.ptlb-cart-row__current {
  font-size: 18px;
  font-weight: 700;
  color: var(--ptlb-price);
}
@media (max-width: 640px) {
  .ptlb-cart-row {
    grid-template-columns: 72px 1fr;
  }
  .ptlb-cart-row__price {
    grid-column: 1 / -1;
    flex-direction: row;
    justify-content: flex-end;
    align-items: baseline;
    gap: 10px;
  }
}
</style>
