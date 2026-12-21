<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Product } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppPrice from '~/components/atoms/AppPrice.vue';
import AppRatingStars from '~/components/atoms/AppRatingStars.vue';
import AppTag from '~/components/atoms/AppTag.vue';
import QuantityStepper from '~/components/molecules/QuantityStepper.vue';
import { useCart } from '~/composables/useCart';
import { useFavorites } from '~/composables/useFavorites';
import { useUiStore } from '~/stores/ui';
import { formatPrice } from '~/utils/formatters';

interface Props {
  product: Product;
}

const props = defineProps<Props>();

const cart = useCart();
const favorites = useFavorites();
const ui = useUiStore();

const qty = ref(1);
const selectedVariant = ref(props.product.variants?.[0]?.label || 'Standart');

const activePrice = computed(() => {
  const variant = props.product.variants?.find((v) => v.label === selectedVariant.value);
  return variant ? variant.price : props.product.price;
});

const estimatedParaPuan = computed(() => (activePrice.value * qty.value * 0.04).toFixed(2));
const isFav = computed(() => favorites.isFavorite(props.product.id));
const hasAlert = computed(() => favorites.isPriceAlertActive(props.product.id));

function handleAddToCart(): void {
  const variantObj: Product = {
    ...props.product,
    price: activePrice.value,
    title:
      selectedVariant.value !== 'Standart'
        ? `${props.product.title} (${selectedVariant.value})`
        : props.product.title,
  };
  cart.addToCart(variantObj, qty.value, true);
}

function handleToggleFav(): void {
  const added = favorites.toggleFavorite(props.product.id);
  ui.notify(added ? 'Favorilerinize eklendi.' : 'Favorilerinizden çıkarıldı.', 'info');
}

function handlePriceAlert(): void {
  const active = favorites.togglePriceAlert(props.product.id);
  ui.notify(active ? 'Fiyat düşünce haber vereceğiz.' : 'Fiyat alarmı kapatıldı.', 'info');
}
</script>

<template>
  <div class="ptlb-buybox">
    <div class="ptlb-buybox-top">
      <NuxtLink :to="`/marka/${product.brandSlug}`" class="ptlb-brand-pill">
        {{ product.brand }}
      </NuxtLink>
      <button type="button" class="ptlb-seller-link" @click="ui.openDrawer('seller', product)">
        Yetkili Satıcı: <strong>Petlebi</strong>
      </button>
    </div>

    <h1 class="ptlb-prod-title">{{ product.title }}</h1>

    <div class="ptlb-rating-bar">
      <AppRatingStars :rating="product.rating" :review-count="product.reviewCount" :show-score="true" />
      <span class="ptlb-sku">Stok Kodu: {{ product.sku || `PTL-${product.id}` }}</span>
    </div>

    <div class="ptlb-price-panel">
      <AppPrice
        :price="activePrice"
        :old-price="product.oldPrice"
        :cart-discount-percent="product.cartDiscountPercent"
        :show-discount-badge="true"
        size="lg"
      />
      <div v-if="product.lowestPriceNote" class="ptlb-lowest-note">
        {{ product.lowestPriceNote }}
      </div>
      <div class="ptlb-pp-row">
        <AppTag variant="success">Para Puan</AppTag>
        <span>Bu alışverişten <strong>{{ estimatedParaPuan }} TL</strong> değerinde Para Puan kazanın!</span>
      </div>
    </div>

    <div v-if="product.variants && product.variants.length > 0" class="ptlb-variants-box">
      <div class="ptlb-variant-label">Ağırlık / Seçenek: <strong>{{ selectedVariant }}</strong></div>
      <div class="ptlb-variant-chips">
        <button
          v-for="v in product.variants"
          :key="v.label"
          type="button"
          class="ptlb-variant-chip"
          :class="{ 'is-selected': selectedVariant === v.label }"
          @click="selectedVariant = v.label"
        >
          <span>{{ v.label }}</span>
          <small>{{ formatPrice(v.price) }}</small>
        </button>
      </div>
    </div>

    <div class="ptlb-actions-row">
      <QuantityStepper v-model="qty" :min="1" :max="20" />
      <AppButton variant="primary" size="lg" block @click="handleAddToCart">
        <AppIcon name="cart" :size="18" />
        <span>Sepete Ekle</span>
      </AppButton>
    </div>

    <div class="ptlb-sub-actions">
      <button type="button" class="ptlb-sub-btn" :class="{ 'is-active': isFav }" @click="handleToggleFav">
        <AppIcon :name="isFav ? 'heart-filled' : 'heart'" :size="16" :color="isFav ? '#e20714' : 'currentColor'" />
        <span>{{ isFav ? 'Favorilerimde' : 'Favorilere Ekle' }}</span>
      </button>
      <button type="button" class="ptlb-sub-btn" :class="{ 'is-active': hasAlert }" @click="handlePriceAlert">
        <AppIcon name="bell" :size="16" />
        <span>{{ hasAlert ? 'Alarm Aktif' : 'Fiyatı Düşünce Haber Ver' }}</span>
      </button>
    </div>

    <div class="ptlb-perks-grid">
      <button type="button" class="ptlb-perk-item" @click="ui.openDrawer('installments', product)">
        <AppIcon name="credit-card" :size="18" color="#78a942" />
        <span>Taksit Seçenekleri</span>
      </button>
      <button type="button" class="ptlb-perk-item" @click="ui.openDrawer('returns', product)">
        <AppIcon name="rotate-ccw" :size="18" color="#78a942" />
        <span>Kolay İade &amp; Değişim</span>
      </button>
      <button type="button" class="ptlb-perk-item" @click="ui.openDrawer('advisor', product)">
        <AppIcon name="sparkles" :size="18" color="#e20714" />
        <span>Vet / Mama Danışmanı</span>
      </button>
    </div>

    <div class="ptlb-shipping-banner">
      <AppIcon name="truck" :size="18" color="#0d6e4e" />
      <span>{{ product.promoNote || 'Saat 16:00’ya kadar verilen siparişler aynı gün kargoda!' }}</span>
    </div>
  </div>
</template>

<style scoped>
.ptlb-buybox {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-buybox-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ptlb-brand-pill {
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
}

.ptlb-seller-link {
  border: none;
  background: none;
  font-size: 12px;
  color: var(--color-text-muted);
  cursor: pointer;
}

.ptlb-prod-title {
  margin: 0;
  font-size: 20px;
  line-height: 1.35;
  font-weight: 700;
  color: var(--color-text);
}

.ptlb-rating-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.ptlb-sku {
  font-size: 12px;
  color: var(--color-text-muted);
}

.ptlb-price-panel {
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ptlb-lowest-note {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-primary);
}

.ptlb-pp-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--color-text);
}

.ptlb-variants-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ptlb-variant-label {
  font-size: 13px;
}

.ptlb-variant-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ptlb-variant-chip {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 8px;
  padding: 7px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  font-size: 12.5px;
}

.ptlb-variant-chip.is-selected {
  border-color: var(--color-primary);
  background: #fff5f5;
  color: var(--color-primary);
  font-weight: 700;
}

.ptlb-actions-row {
  display: flex;
  align-items: stretch;
  gap: 10px;
}

.ptlb-sub-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ptlb-sub-btn {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 8px;
  padding: 9px 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-sub-btn.is-active {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ptlb-perks-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.ptlb-perk-item {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 8px;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
}

.ptlb-shipping-banner {
  background: #eef8f1;
  border: 1px solid #ccead6;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: #0d6e4e;
}
</style>
