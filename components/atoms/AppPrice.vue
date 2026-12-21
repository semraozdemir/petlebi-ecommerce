<template>
  <div class="ptlb-price" :class="[`ptlb-price--${size}`, `ptlb-price--${layout}`]">
    <template v-if="layout === 'stacked'">
      <span v-if="hasDiscount" class="ptlb-price__old">{{ formatPrice(oldPrice) }}</span>
      <div class="ptlb-price__stack-block">
        <span v-if="showCartLabel && hasDiscount" class="ptlb-price__cart-label">Sepette</span>
        <span class="ptlb-price__current">{{ formatPrice(price) }}</span>
      </div>
    </template>

    <template v-else-if="layout === 'listing'">
      <span v-if="hasDiscount" class="ptlb-price__old">{{ formatPrice(oldPrice) }}</span>
      <div class="ptlb-price__listing-row">
        <span class="ptlb-price__current">{{ formatPrice(price) }}</span>
        <span v-if="hasDiscount && discountPercent" class="ptlb-price__listing-pct">
          Sepette %{{ discountPercent }} indirimli
        </span>
      </div>
    </template>

    <template v-else>
      <div v-if="hasDiscount" class="ptlb-price__old-row">
        <span class="ptlb-price__old">{{ formatPrice(oldPrice) }}</span>
        <span v-if="showDiscountBadge && discountPercent" class="ptlb-price__pct">
          Sepette %{{ discountPercent }} indirimli
        </span>
      </div>
      <div class="ptlb-price__current-row">
        <span v-if="showCartLabel && hasDiscount" class="ptlb-price__cart-label">Sepette</span>
        <span class="ptlb-price__current">{{ formatPrice(price) }}</span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatPrice } from '~/utils/formatters'

const props = withDefaults(
  defineProps<{
    price: number
    oldPrice?: number | null
    cartDiscountPercent?: number
    discountPercent?: number
    showCartLabel?: boolean
    showDiscountBadge?: boolean
    layout?: 'stacked' | 'listing' | 'inline'
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    oldPrice: null,
    cartDiscountPercent: 0,
    discountPercent: 0,
    showCartLabel: true,
    showDiscountBadge: false,
    layout: 'inline',
    size: 'md'
  }
)

const hasDiscount = computed<boolean>(() => Boolean(props.oldPrice && props.oldPrice > props.price))

const discountPercent = computed<number>(() => {
  const explicitPct = props.cartDiscountPercent || props.discountPercent || 0
  if (explicitPct) return explicitPct
  if (hasDiscount.value && props.oldPrice) {
    return Math.round(((props.oldPrice - props.price) / props.oldPrice) * 100)
  }
  return 0
})
</script>

<style scoped>
.ptlb-price {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ptlb-price__old-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ptlb-price__old {
  font-size: 12px;
  color: #616161;
  text-decoration: line-through;
  line-height: 1.25;
}
.ptlb-price__pct {
  font-size: var(--ptlb-text-xs);
  font-weight: 600;
  color: var(--ptlb-price);
  background: var(--ptlb-green-soft);
  padding: 2px 7px;
  border-radius: var(--ptlb-radius-pill);
}
.ptlb-price__stack-block {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}
.ptlb-price--stacked .ptlb-price__old {
  font-size: 12px;
  color: #616161;
  margin-bottom: 1px;
}
.ptlb-price--stacked .ptlb-price__cart-label {
  font-size: 11px;
  font-weight: 400;
  color: #0b6029;
  line-height: 1.25;
}
.ptlb-price--stacked .ptlb-price__current {
  font-size: 16px;
  font-weight: 700;
  color: #0b6029;
  line-height: 1.15;
}
.ptlb-price__listing-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
}
.ptlb-price--listing .ptlb-price__current {
  font-size: 16px;
  font-weight: 700;
  color: #0b6029;
  line-height: 1.18;
}
.ptlb-price__listing-pct {
  font-size: 11px;
  font-weight: 500;
  color: #0b6029;
  line-height: 1.2;
}
.ptlb-price__current-row {
  display: flex;
  align-items: baseline;
  gap: 5px;
  flex-wrap: wrap;
}
.ptlb-price__cart-label {
  font-size: 11px;
  font-weight: 600;
  color: #0b6029;
}
.ptlb-price__current {
  font-size: var(--ptlb-text-lg);
  font-weight: 700;
  color: #0b6029;
  line-height: 1.15;
}
.ptlb-price--lg .ptlb-price__old {
  font-size: var(--ptlb-text-base);
}
.ptlb-price--lg .ptlb-price__current {
  font-size: 26px;
}
.ptlb-price--sm .ptlb-price__current {
  font-size: var(--ptlb-text-base);
}
</style>
