<script setup lang="ts">
import { computed } from 'vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppProgressBar from '~/components/atoms/AppProgressBar.vue';
import QuantityStepper from '~/components/molecules/QuantityStepper.vue';
import { useCart } from '~/composables/useCart';
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart';
import { formatPrice } from '~/utils/formatters';

const cart = useCart();

const isOpen = computed(() => cart.addToCartDrawerOpen.value);

const shippingPercent = computed(() => {
  const ratio = (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100;
  return Math.min(100, Math.round(ratio));
});
</script>

<template>
  <AppModalBackdrop :open="isOpen" @close="cart.closeAddToCartDrawer">
    <div class="ptlb-minicart" role="dialog" aria-label="Sepetim">
      <div class="ptlb-mc-head">
        <div class="ptlb-mc-title">
          <AppIcon name="cart" :size="18" color="#e20714" />
          <span>Sepetim ({{ cart.totalItems.value }} Ürün)</span>
        </div>
        <button type="button" class="ptlb-mc-close" aria-label="Kapat" @click="cart.closeAddToCartDrawer">
          <AppIcon name="x" :size="20" />
        </button>
      </div>

      <div class="ptlb-mc-ship">
        <p v-if="cart.isFreeShipping.value" class="ptlb-mc-ship-ok">
          Harika! Siparişiniz <strong>Ücretsiz Kargo</strong> hakkı kazandı.
        </p>
        <p v-else class="ptlb-mc-ship-left">
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping.value) }}</strong> daha ekleyin.
        </p>
        <AppProgressBar :percent="shippingPercent" />
      </div>

      <div v-if="cart.items.value.length === 0" class="ptlb-mc-empty">
        <AppIcon name="cart" :size="40" color="#d1d5db" />
        <p>Sepetiniz şu an boş.</p>
        <NuxtLink to="/" @click="cart.closeAddToCartDrawer">
          <AppButton variant="primary" size="md">Alışverişe Başla</AppButton>
        </NuxtLink>
      </div>

      <div v-else class="ptlb-mc-list">
        <div v-for="item in cart.items.value" :key="item.id" class="ptlb-mc-item">
          <img :src="item.image" :alt="item.title" class="ptlb-mc-img" />
          <div class="ptlb-mc-info">
            <div class="ptlb-mc-brand">{{ item.brand }}</div>
            <NuxtLink
              :to="`/urun/${item.slug}`"
              class="ptlb-mc-name"
              @click="cart.closeAddToCartDrawer"
            >
              {{ item.title }}
            </NuxtLink>
            <div class="ptlb-mc-row">
              <QuantityStepper
                :model-value="item.qty"
                :min="1"
                :max="20"
                @update:model-value="(q) => cart.updateQty(item.id, q)"
              />
              <strong>{{ formatPrice(item.price * item.qty) }}</strong>
            </div>
          </div>
          <button
            type="button"
            class="ptlb-mc-del"
            aria-label="Ürünü sil"
            @click="cart.removeItem(item.id)"
          >
            <AppIcon name="trash" :size="15" />
          </button>
        </div>
      </div>

      <div v-if="cart.items.value.length > 0" class="ptlb-mc-foot">
        <div class="ptlb-mc-total">
          <span>Ara Toplam</span>
          <strong>{{ formatPrice(cart.finalTotal.value) }}</strong>
        </div>
        <div class="ptlb-mc-btns">
          <NuxtLink to="/sepet" class="ptlb-mc-link" @click="cart.closeAddToCartDrawer">
            <AppButton variant="outline" size="md" block>Sepete Git</AppButton>
          </NuxtLink>
          <NuxtLink to="/odeme" class="ptlb-mc-link" @click="cart.closeAddToCartDrawer">
            <AppButton variant="primary" size="md" block>Hemen Al</AppButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-minicart {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(410px, 94vw);
  background: var(--color-white);
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 28px rgba(0, 0, 0, 0.16);
}

.ptlb-mc-head {
  padding: 16px 18px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-mc-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 700;
}

.ptlb-mc-close,
.ptlb-mc-del {
  border: none;
  background: none;
  cursor: pointer;
  color: var(--color-text-muted);
}

.ptlb-mc-ship {
  padding: 12px 18px;
  background: var(--color-bg-soft);
  border-bottom: 1px solid var(--color-border);
  font-size: 12.5px;
}

.ptlb-mc-ship p {
  margin: 0 0 8px;
}

.ptlb-mc-ship-ok {
  color: #0d6e4e;
}

.ptlb-mc-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--color-text-muted);
}

.ptlb-mc-list {
  flex: 1;
  overflow-y: auto;
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-mc-item {
  display: flex;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
  align-items: flex-start;
}

.ptlb-mc-img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 4px;
}

.ptlb-mc-info {
  flex: 1;
  min-width: 0;
}

.ptlb-mc-brand {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-primary);
}

.ptlb-mc-name {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-text);
  margin: 2px 0 8px;
}

.ptlb-mc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ptlb-mc-foot {
  padding: 16px 18px;
  border-top: 1px solid var(--color-border);
  background: var(--color-white);
}

.ptlb-mc-total {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  margin-bottom: 12px;
}

.ptlb-mc-total strong {
  font-size: 18px;
  color: var(--color-primary);
}

.ptlb-mc-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ptlb-mc-link {
  text-decoration: none;
}
</style>
