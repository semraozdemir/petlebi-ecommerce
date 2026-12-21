<script setup lang="ts">
import { computed } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppProgressBar from '~/components/atoms/AppProgressBar.vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import CartItemRow from '~/components/molecules/CartItemRow.vue';
import GiftItemRow from '~/components/molecules/GiftItemRow.vue';
import OrderSummaryCard from '~/components/organisms/OrderSummaryCard.vue';
import { useCart } from '~/composables/useCart';
import { FREE_SHIPPING_THRESHOLD } from '~/stores/cart';
import { useFavorites } from '~/composables/useFavorites';
import { useUiStore } from '~/stores/ui';
import { formatPrice } from '~/utils/formatters';

const cart = useCart();
const favorites = useFavorites();
const ui = useUiStore();

useSeoMeta({
  title: 'Sepetim | Petlebi.com',
});

const shipPercent = computed(() => Math.min(100, Math.round((cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100)));

function handleToggleFav(productId: number): void {
  const added = favorites.toggleFavorite(productId);
  ui.notify(added ? 'Favorilerinize eklendi.' : 'Favorilerinizden çıkarıldı.', 'info');
}
</script>

<template>
  <div class="ptlb-container ptlb-cart-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Sepetim' }]" />

    <h1 class="ptlb-cart-title">Sepetim ({{ cart.totalItems.value }} Ürün)</h1>

    <div v-if="cart.items.value.length === 0" class="ptlb-cart-empty">
      <AppIcon name="cart" :size="48" color="#d1d5db" />
      <h2>Alışveriş sepetiniz şu an boş.</h2>
      <p>Evcil dostunuz için yüzlerce orijinal ürün arasından hemen seçim yapabilirsiniz.</p>
      <NuxtLink to="/cok-satanlar">
        <AppButton variant="primary" size="lg">Çok Satanlara Göz At</AppButton>
      </NuxtLink>
    </div>

    <div v-else class="ptlb-cart-grid">
      <div class="ptlb-cart-left">
        <div class="ptlb-ship-bar">
          <div class="ptlb-ship-text">
            <AppIcon name="truck" :size="18" color="#0d6e4e" />
            <span v-if="cart.isFreeShipping.value">
              Tebrikler! Siparişiniz için <strong>Ücretsiz Kargo</strong> kazandınız.
            </span>
            <span v-else>
              Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping.value) }}</strong> daha ürün ekleyin.
            </span>
          </div>
          <AppProgressBar :percent="shipPercent" />
        </div>

        <div class="ptlb-cart-list">
          <CartItemRow
            v-for="item in cart.items.value"
            :key="item.id"
            :item="item"
            :is-favorite="favorites.isFavorite(item.id)"
            @update-qty="(q: number) => cart.updateQty(item.id, q)"
            @remove="cart.removeItem(item.id)"
            @toggle-favorite="handleToggleFav(item.id)"
          />
        </div>

        <div v-if="cart.giftItems.value.length > 0" class="ptlb-gifts-box">
          <h3>Sepetinize Özel Hediye Ürünler</h3>
          <div class="ptlb-gifts-list">
            <GiftItemRow v-for="g in cart.giftItems.value" :key="g.id" :gift="g" />
          </div>
        </div>
      </div>

      <OrderSummaryCard cta-label="Alışverişi Tamamla" cta-to="/odeme" />
    </div>
  </div>
</template>

<style scoped>
.ptlb-cart-page {
  padding: 14px 0 44px;
}

.ptlb-cart-title {
  margin: 12px 0 18px;
  font-size: 22px;
}

.ptlb-cart-empty {
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
  padding: 56px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ptlb-cart-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 22px;
  align-items: start;
}

.ptlb-cart-left {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-ship-bar {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 14px 16px;
}

.ptlb-ship-text {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  margin-bottom: 10px;
}

.ptlb-cart-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-gifts-box {
  background: #f5fbf2;
  border: 1px solid #ccead6;
  border-radius: 10px;
  padding: 14px 16px;
}

.ptlb-gifts-box h3 {
  margin: 0 0 10px;
  font-size: 14px;
}

.ptlb-gifts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (max-width: 900px) {
  .ptlb-cart-grid {
    grid-template-columns: 1fr;
  }
}
</style>
