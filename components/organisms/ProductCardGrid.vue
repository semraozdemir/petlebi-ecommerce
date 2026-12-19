<script setup lang="ts">
import type { Product } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppSkeleton from '~/components/atoms/AppSkeleton.vue';
import ProductCard from '~/components/molecules/ProductCard.vue';
import { useCart } from '~/composables/useCart';
import { useFavorites } from '~/composables/useFavorites';
import { useUiStore } from '~/stores/ui';

interface Props {
  products: Product[];
  loading?: boolean;
  showAppPromoCard?: boolean;
  emptyTitle?: string;
  emptySubtitle?: string;
}

withDefaults(defineProps<Props>(), {
  loading: false,
  showAppPromoCard: false,
  emptyTitle: 'Aradığınız kriterlere uygun ürün bulunamadı.',
  emptySubtitle: 'Filtreleri temizleyerek tüm ürünleri görüntüleyebilirsiniz.',
});

const emit = defineEmits<{
  'clear-filters': [];
}>();

const cart = useCart();
const favorites = useFavorites();
const ui = useUiStore();

function handleAddToCart(product: Product): void {
  cart.addToCart(product, 1, true);
  ui.notify(`${product.brand} sepetinize eklendi.`, 'success');
}

function handleToggleFavorite(productId: number): void {
  const added = favorites.toggleFavorite(productId);
  ui.notify(added ? 'Favorilerinize eklendi.' : 'Favorilerinizden çıkarıldı.', 'info');
}

function handleQuickView(product: Product): void {
  ui.openDrawer('quickview', product);
}
</script>

<template>
  <div v-if="loading" class="ptlb-prod-grid">
    <div v-for="n in 8" :key="n" class="ptlb-grid-skel">
      <AppSkeleton width="100%" height="185px" radius="8px" />
      <AppSkeleton width="90%" height="16px" radius="4px" />
      <AppSkeleton width="55%" height="14px" radius="4px" />
      <AppSkeleton width="100%" height="36px" radius="6px" />
    </div>
  </div>

  <div v-else-if="products.length === 0" class="ptlb-empty-box">
    <AppIcon name="search" :size="40" color="#9ca3af" />
    <h3>{{ emptyTitle }}</h3>
    <p>{{ emptySubtitle }}</p>
    <AppButton variant="outline" size="md" @click="emit('clear-filters')">Filtreleri Temizle</AppButton>
  </div>

  <div v-else class="ptlb-prod-grid">
    <template v-for="(prod, idx) in products" :key="prod.id">
      <div v-if="showAppPromoCard && idx === 4" class="ptlb-app-promo-card">
        <div class="ptlb-app-qr-badge">Uygulamayı İndirmek İçin QR Kodu Okut!</div>
        <div class="ptlb-app-title">Alışverişin En Pratik Hali</div>
        <p class="ptlb-app-desc">Uygulamadan vereceğin <strong>2.000 TL ve üzeri</strong> siparişlerde <strong>250 TL</strong> indirim</p>
        <div class="ptlb-app-code">İNDİRİM KODU: APP250</div>
      </div>

      <ProductCard
        :product="prod"
        :is-favorite="favorites.isFavorite(prod.id)"
        @add-to-cart="handleAddToCart"
        @toggle-favorite="handleToggleFavorite"
        @quick-view="handleQuickView"
      />
    </template>
  </div>
</template>

<style scoped>
.ptlb-prod-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.ptlb-grid-skel {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--color-white);
}

.ptlb-empty-box {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  padding: 48px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ptlb-empty-box h3 {
  margin: 0;
  font-size: 17px;
}

.ptlb-empty-box p {
  margin: 0 0 8px;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-app-promo-card {
  border: 1px solid #f0d7d9;
  background: linear-gradient(180deg, #fff8f8 0%, #ffffff 100%);
  border-radius: 10px;
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  text-align: center;
}

.ptlb-app-qr-badge {
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 700;
}

.ptlb-app-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
}

.ptlb-app-desc {
  margin: 0;
  font-size: 13px;
  color: var(--color-text);
  line-height: 1.45;
}

.ptlb-app-code {
  border: 1.5px dashed var(--color-border-strong);
  border-radius: 8px;
  padding: 8px;
  font-size: 12.5px;
  font-weight: 800;
  color: var(--color-text);
}

@media (max-width: 1120px) {
  .ptlb-prod-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .ptlb-prod-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
