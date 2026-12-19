<script setup lang="ts">
import type { Product } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppPrice from '~/components/atoms/AppPrice.vue';
import { useCart } from '~/composables/useCart';

interface Props {
  product: Product;
  visible?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  visible: true,
});

const cart = useCart();

function addNow(): void {
  cart.addToCart(props.product, 1, true);
}
</script>

<template>
  <div v-if="visible" class="ptlb-sticky-buy">
    <div class="ptlb-sticky-inner">
      <div class="ptlb-sticky-prod">
        <img :src="product.image || product.images?.[0] || ''" :alt="product.title" class="ptlb-sticky-img" />
        <div class="ptlb-sticky-meta">
          <div class="ptlb-sticky-brand">{{ product.brand }}</div>
          <div class="ptlb-sticky-name">{{ product.title }}</div>
        </div>
      </div>
      <div class="ptlb-sticky-cta">
        <AppPrice :price="product.price" :old-price="product.oldPrice" size="md" />
        <AppButton variant="primary" size="md" @click="addNow">Sepete Ekle</AppButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-sticky-buy {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--color-white);
  border-top: 1px solid var(--color-border);
  box-shadow: 0 -4px 14px rgba(0, 0, 0, 0.08);
  z-index: 60;
  padding: 10px 16px;
}

.ptlb-sticky-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ptlb-sticky-prod {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.ptlb-sticky-img {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.ptlb-sticky-brand {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-primary);
}

.ptlb-sticky-name {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 460px;
}

.ptlb-sticky-cta {
  display: flex;
  align-items: center;
  gap: 16px;
}

@media (max-width: 720px) {
  .ptlb-sticky-name {
    max-width: 140px;
  }
}
</style>
