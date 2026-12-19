<script setup lang="ts">
import AppBadge from '~/components/atoms/AppBadge.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { useOrdersStore } from '~/stores/orders';
import { formatPrice } from '~/utils/formatters';

const ordersStore = useOrdersStore();
</script>

<template>
  <div class="ptlb-orders-page">
    <h2>Siparişlerim ({{ ordersStore.orders.length }})</h2>

    <div v-if="ordersStore.orders.length === 0" class="ptlb-orders-empty">
      <p>Henüz verilmiş bir siparişiniz bulunmuyor.</p>
      <NuxtLink to="/cok-satanlar">
        <AppButton variant="primary" size="sm">Alışverişe Başla</AppButton>
      </NuxtLink>
    </div>

    <div v-else class="ptlb-orders-list">
      <div v-for="ord in ordersStore.orders" :key="ord.id" class="ptlb-order-card">
        <div class="ptlb-ord-top">
          <div>
            <strong>Sipariş No: {{ ord.id }}</strong>
            <span class="ptlb-ord-date"> • {{ ord.date }}</span>
          </div>
          <AppBadge variant="gain">{{ ord.status }}</AppBadge>
        </div>

        <div class="ptlb-ord-mid">
          <div class="ptlb-ord-thumbs">
            <img v-for="item in ord.items.slice(0, 3)" :key="item.id" :src="item.image" :alt="item.title" />
          </div>
          <div class="ptlb-ord-sum">
            <div>Toplam: <strong>{{ formatPrice(ord.total) }}</strong></div>
            <small>{{ ord.itemsCount }} ürün • +{{ ord.earnedPuan }} Para Puan</small>
          </div>
          <NuxtLink :to="`/hesabim/siparislerim/${ord.id}`">
            <AppButton variant="outline" size="sm">Sipariş Detayı</AppButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-orders-page h2 {
  margin: 0 0 16px;
  font-size: 19px;
}

.ptlb-orders-empty {
  text-align: center;
  padding: 36px;
  color: var(--color-text-muted);
}

.ptlb-orders-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-order-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 16px;
}

.ptlb-ord-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
}

.ptlb-ord-date {
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.ptlb-ord-mid {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.ptlb-ord-thumbs {
  display: flex;
  gap: 8px;
}

.ptlb-ord-thumbs img {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 3px;
}

.ptlb-ord-sum {
  flex: 1;
  font-size: 13.5px;
}

.ptlb-ord-sum small {
  color: var(--color-accent-green);
}
</style>
