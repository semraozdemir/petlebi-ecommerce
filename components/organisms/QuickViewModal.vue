<script setup lang="ts">
import { computed } from 'vue';
import type { Product } from '~/types';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppPrice from '~/components/atoms/AppPrice.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppRatingStars from '~/components/atoms/AppRatingStars.vue';
import { useUiStore } from '~/stores/ui';
import { useCart } from '~/composables/useCart';

const ui = useUiStore();
const cart = useCart();

const isOpen = computed(() => ui.activeDrawer?.type === 'quickview');

const product = computed<Product | null>(() => {
  const payload = ui.activeDrawer?.payload;
  if (!payload || typeof payload !== 'object') return null;
  if ('title' in payload && 'price' in payload) {
    return payload as Product;
  }
  return null;
});

function addFromModal(): void {
  if (!product.value) return;
  cart.addToCart(product.value, 1, true);
  ui.closeDrawer();
}
</script>

<template>
  <AppModalBackdrop :open="isOpen" @close="ui.closeDrawer">
    <div v-if="product" class="ptlb-qv-modal" role="dialog" aria-label="Hızlı Ürün Önizleme">
      <button type="button" class="ptlb-qv-close" aria-label="Kapat" @click="ui.closeDrawer">
        <AppIcon name="x" :size="20" />
      </button>
      <div class="ptlb-qv-grid">
        <div class="ptlb-qv-img-box">
          <img :src="product.image || product.images?.[0] || ''" :alt="product.title" />
        </div>
        <div class="ptlb-qv-info">
          <div class="ptlb-qv-brand">{{ product.brand }}</div>
          <h3 class="ptlb-qv-title">{{ product.title }}</h3>
          <AppRatingStars :rating="product.rating" :review-count="product.reviewCount" :show-score="true" />
          <AppPrice
            :price="product.price"
            :old-price="product.oldPrice"
            :cart-discount-percent="product.cartDiscountPercent"
            :show-discount-badge="true"
            size="lg"
          />
          <p class="ptlb-qv-desc">
            {{ product.description || `${product.brand} güvencesiyle orijinal ürün, aynı gün hızlı kargo.` }}
          </p>
          <div class="ptlb-qv-actions">
            <AppButton variant="primary" size="lg" block @click="addFromModal">Sepete Ekle</AppButton>
            <NuxtLink :to="`/urun/${product.slug}`" class="ptlb-qv-detail" @click="ui.closeDrawer">
              <AppButton variant="outline" size="md" block>Ürün Detayına Git</AppButton>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-qv-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(760px, 95vw);
  background: var(--color-white);
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 20px 54px rgba(0, 0, 0, 0.22);
}

.ptlb-qv-close {
  position: absolute;
  top: 14px;
  right: 14px;
  border: none;
  background: none;
  cursor: pointer;
}

.ptlb-qv-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  align-items: center;
}

.ptlb-qv-img-box {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 16px;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ptlb-qv-img-box img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.ptlb-qv-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-qv-brand {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary);
}

.ptlb-qv-title {
  margin: 0;
  font-size: 18px;
  line-height: 1.35;
}

.ptlb-qv-desc {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-qv-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
}

.ptlb-qv-detail {
  text-decoration: none;
}

@media (max-width: 680px) {
  .ptlb-qv-grid {
    grid-template-columns: 1fr;
  }
  .ptlb-qv-img-box {
    height: 180px;
  }
}
</style>
