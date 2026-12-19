<script setup lang="ts">
import { computed } from 'vue';
import AppBadge from '~/components/atoms/AppBadge.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { useOrdersStore } from '~/stores/orders';
import { formatPrice } from '~/utils/formatters';

const route = useRoute();
const ordersStore = useOrdersStore();

const orderId = computed(() => String(route.params.id || ''));
const order = computed(() => ordersStore.getOrderById(orderId.value));
</script>

<template>
  <div class="ptlb-ord-detail">
    <div class="ptlb-od-head">
      <NuxtLink to="/hesabim/siparislerim" class="ptlb-back-link">← Siparişlerime Dön</NuxtLink>
      <AppBadge v-if="order" variant="gain">{{ order.status }}</AppBadge>
    </div>

    <template v-if="order">
      <h2>Sipariş #{{ order.id }}</h2>
      <p class="ptlb-od-meta">{{ order.date }} • Kazanılan Para Puan: <strong>{{ order.earnedPuan }} TL</strong></p>

      <div class="ptlb-od-info">
        <div><strong>Teslimat Adresi:</strong> {{ order.addressSummary }}</div>
        <div><strong>Ödeme Yöntemi:</strong> {{ order.paymentMethod === 'card' ? 'Kredi / Banka Kartı' : 'Havale / EFT' }}</div>
        <div><strong>Toplam Ödenen:</strong> {{ formatPrice(order.total) }}</div>
      </div>

      <div class="ptlb-od-items">
        <div v-for="item in order.items" :key="item.id" class="ptlb-od-item">
          <img :src="item.image" :alt="item.title" />
          <div class="ptlb-od-item-info">
            <NuxtLink :to="`/urun/${item.slug}`">{{ item.title }}</NuxtLink>
            <small>{{ item.qty }} adet × {{ formatPrice(item.price) }}</small>
          </div>
          <strong>{{ formatPrice(item.price * item.qty) }}</strong>
        </div>
      </div>
    </template>

    <div v-else class="ptlb-od-empty">
      <p>Belirtilen sipariş kaydı bulunamadı.</p>
      <NuxtLink to="/hesabim/siparislerim">
        <AppButton variant="primary" size="sm">Sipariş Listesine Dön</AppButton>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.ptlb-od-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.ptlb-back-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
}

.ptlb-ord-detail h2 {
  margin: 0 0 4px;
  font-size: 20px;
}

.ptlb-od-meta {
  margin: 0 0 16px;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-od-info {
  background: var(--color-bg-soft);
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  margin-bottom: 16px;
}

.ptlb-od-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-od-item {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 10px 12px;
}

.ptlb-od-item img {
  width: 52px;
  height: 52px;
  object-fit: contain;
}

.ptlb-od-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 13.5px;
}

.ptlb-od-item-info a {
  color: var(--color-text);
  font-weight: 600;
}

.ptlb-od-item-info small {
  color: var(--color-text-muted);
}
</style>
