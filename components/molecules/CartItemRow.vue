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
        <AppBadge v-if="discountPercent > 0" variant="fast-delivery">
          Sepette %{{ discountPercent }} indirimli
        </AppBadge>
      </div>

      <div class="ptlb-cart-row__actions">
        <div class="ptlb-cart-row__stepper" role="group" aria-label="Adet seçici">
          <button
            type="button"
            class="ptlb-cart-row__step-btn"
            :disabled="item.qty <= 1"
            aria-label="Azalt"
            @click="$emit('update-qty', item.qty - 1)"
          >
            <AppIcon name="minus" :size="13" />
          </button>
          <span class="ptlb-cart-row__step-val">{{ item.qty }}</span>
          <button
            type="button"
            class="ptlb-cart-row__step-btn"
            :disabled="item.qty >= 20"
            aria-label="Artır"
            @click="$emit('update-qty', item.qty + 1)"
          >
            <AppIcon name="plus" :size="13" />
          </button>
        </div>
        <button type="button" class="ptlb-cart-row__del" @click="$emit('remove')">
          <AppIcon name="trash" :size="15" /> Sil
        </button>
        <button
          type="button"
          class="ptlb-cart-row__fav"
          :class="{ 'is-active': isFavorite }"
          :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          :title="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="$emit('toggle-favorite', item.id)"
        >
          <AppIcon :name="isFavorite ? 'heart-filled' : 'heart'" :size="15" />
        </button>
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

const discountPercent = computed<number>(() => {
  if (props.item.oldPrice && props.item.oldPrice > props.item.price) {
    return Math.max(1, Math.round(((props.item.oldPrice - props.item.price) / props.item.oldPrice) * 100))
  }
  return props.item.cartDiscountPercent || 0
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
.ptlb-cart-row__stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-pill);
  background: var(--ptlb-white);
  overflow: hidden;
  height: 30px;
}
.ptlb-cart-row__step-btn {
  width: 28px;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-body-color);
  transition: background-color var(--ptlb-transition-fast), color var(--ptlb-transition-fast);
}
.ptlb-cart-row__step-btn:hover:not(:disabled) {
  background: var(--ptlb-soft-gray-1);
  color: var(--ptlb-primary);
}
.ptlb-cart-row__step-btn:disabled {
  color: var(--ptlb-gray);
  cursor: not-allowed;
}
.ptlb-cart-row__step-val {
  min-width: 26px;
  text-align: center;
  font-size: var(--ptlb-text-sm);
  font-weight: 700;
  color: var(--ptlb-body-color);
}
.ptlb-cart-row__fav {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-2);
  color: var(--ptlb-dark-gray);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-cart-row__fav:hover,
.ptlb-cart-row__fav.is-active {
  color: var(--ptlb-primary);
  border-color: var(--ptlb-primary);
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
