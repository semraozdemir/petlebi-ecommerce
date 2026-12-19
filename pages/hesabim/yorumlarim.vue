<script setup lang="ts">
import AppRatingStars from '~/components/atoms/AppRatingStars.vue';
import { useOrdersStore } from '~/stores/orders';

const ordersStore = useOrdersStore();
</script>

<template>
  <div class="ptlb-my-reviews">
    <h2>Değerlendirmelerim ({{ ordersStore.reviews.length }})</h2>

    <div v-if="ordersStore.reviews.length === 0" class="ptlb-mr-empty">
      Henüz ürün değerlendirmeniz bulunmuyor.
    </div>

    <div v-else class="ptlb-mr-list">
      <div v-for="rev in ordersStore.reviews" :key="rev.id" class="ptlb-mr-card">
        <img :src="rev.productImage" :alt="rev.productTitle" />
        <div class="ptlb-mr-body">
          <div class="ptlb-mr-top">
            <NuxtLink :to="`/urun/${rev.productSlug}`" class="ptlb-mr-title">{{ rev.productTitle }}</NuxtLink>
            <small>{{ rev.date }}</small>
          </div>
          <AppRatingStars :rating="rev.rating" :show-score="false" size="sm" />
          <p>{{ rev.text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-my-reviews h2 {
  margin: 0 0 16px;
  font-size: 19px;
}

.ptlb-mr-empty {
  color: var(--color-text-muted);
  padding: 20px 0;
}

.ptlb-mr-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-mr-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  gap: 14px;
}

.ptlb-mr-card img {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.ptlb-mr-body {
  flex: 1;
}

.ptlb-mr-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 4px;
}

.ptlb-mr-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
}

.ptlb-mr-body p {
  margin: 8px 0 0;
  font-size: 13.5px;
}
</style>
