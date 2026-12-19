<script setup lang="ts">
import { computed } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import { useOrdersStore } from '~/stores/orders';
import { formatPrice } from '~/utils/formatters';

definePageMeta({
  middleware: 'auth',
});

const route = useRoute();
const ordersStore = useOrdersStore();

const orderId = computed(() => String(route.params.id || ''));
const order = computed(() => ordersStore.getOrderById(orderId.value));

useSeoMeta({
  title: 'Sipariş Onayı | Petlebi.com',
});
</script>

<template>
  <div class="ptlb-container ptlb-confirm-page">
    <div v-if="order" class="ptlb-confirm-card">
      <div class="ptlb-confirm-icon">
        <AppIcon name="check-circle" :size="48" color="#78a942" />
      </div>
      <h1>Siparişiniz Başarıyla Alındı!</h1>
      <p class="ptlb-confirm-no">Sipariş Numaranız: <strong>{{ order.id }}</strong></p>
      <p class="ptlb-confirm-sub">
        {{ order.date }} tarihinde oluşturulan siparişiniz hazırlanmaya başlandı. Bu alışverişten
        <strong>{{ order.earnedPuan }} Para Puan</strong> kazandınız.
      </p>

      <div class="ptlb-confirm-box">
        <div><strong>Teslimat Adresi:</strong> {{ order.addressSummary }}</div>
        <div><strong>Toplam Tutar:</strong> {{ formatPrice(order.total) }}</div>
        <div><strong>Durum:</strong> {{ order.status }}</div>
      </div>

      <div class="ptlb-confirm-items">
        <div v-for="item in order.items" :key="item.id" class="ptlb-confirm-item">
          <img :src="item.image" :alt="item.title" />
          <div class="ptlb-ci-title">{{ item.title }} (x{{ item.qty }})</div>
          <strong>{{ formatPrice(item.price * item.qty) }}</strong>
        </div>
      </div>

      <div class="ptlb-confirm-btns">
        <NuxtLink to="/hesabim/siparislerim">
          <AppButton variant="outline">Siparişlerimi Görüntüle</AppButton>
        </NuxtLink>
        <NuxtLink to="/">
          <AppButton variant="primary">Alışverişe Devam Et</AppButton>
        </NuxtLink>
      </div>
    </div>

    <div v-else class="ptlb-confirm-card">
      <h1>Sipariş kaydı bulunamadı</h1>
      <NuxtLink to="/hesabim/siparislerim">
        <AppButton variant="primary">Siparişlerime Git</AppButton>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.ptlb-confirm-page {
  padding: 32px 0 54px;
  display: flex;
  justify-content: center;
}

.ptlb-confirm-card {
  width: min(640px, 100%);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 30px;
  text-align: center;
}

.ptlb-confirm-card h1 {
  margin: 10px 0 8px;
  font-size: 22px;
}

.ptlb-confirm-no {
  margin: 0 0 8px;
  font-size: 15px;
  color: var(--color-primary);
}

.ptlb-confirm-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-confirm-box {
  background: var(--color-bg-soft);
  border-radius: 10px;
  padding: 14px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  margin-bottom: 18px;
}

.ptlb-confirm-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.ptlb-confirm-item {
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 8px;
  text-align: left;
  font-size: 13px;
}

.ptlb-confirm-item img {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.ptlb-ci-title {
  flex: 1;
}

.ptlb-confirm-btns {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
