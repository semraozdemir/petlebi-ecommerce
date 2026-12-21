<script setup lang="ts">
import { ref } from 'vue';
import type { Product } from '~/types';

interface Props {
  product: Product;
}

defineProps<Props>();

type TabKey = 'desc' | 'specs' | 'delivery';
const activeTab = ref<TabKey>('desc');
</script>

<template>
  <section class="ptlb-prod-info">
    <div class="ptlb-info-tabs" role="tablist">
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'desc'"
        class="ptlb-tab-btn"
        :class="{ 'is-active': activeTab === 'desc' }"
        @click="activeTab = 'desc'"
      >
        Ürün Açıklaması
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'specs'"
        class="ptlb-tab-btn"
        :class="{ 'is-active': activeTab === 'specs' }"
        @click="activeTab = 'specs'"
      >
        Özellikler ve İçerik
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'delivery'"
        class="ptlb-tab-btn"
        :class="{ 'is-active': activeTab === 'delivery' }"
        @click="activeTab = 'delivery'"
      >
        Teslimat ve İade
      </button>
    </div>

    <div class="ptlb-tab-body">
      <div v-if="activeTab === 'desc'" class="ptlb-desc-content">
        <p>{{ product.description || `${product.title}, ${product.brand} kalitesiyle evcil dostunuzun günlük ihtiyaçları için özel olarak geliştirilmiştir.` }}</p>
        <ul v-if="product.features && product.features.length > 0">
          <li v-for="item in product.features" :key="item">{{ item }}</li>
        </ul>
        <p v-if="product.ingredients" class="ptlb-ingred"><strong>İçindekiler:</strong> {{ product.ingredients }}</p>
      </div>

      <div v-else-if="activeTab === 'specs'" class="ptlb-specs-content">
        <table class="ptlb-specs-table">
          <tbody>
            <tr>
              <th>Marka</th>
              <td>{{ product.brand }}</td>
            </tr>
            <tr>
              <th>Kategori</th>
              <td>{{ product.categoryPath?.join(' > ') || product.categorySlug }}</td>
            </tr>
            <tr v-for="spec in product.analysisReport || []" :key="spec.label">
              <th>{{ spec.label }}</th>
              <td>{{ spec.value }}</td>
            </tr>
            <tr v-if="product.weightLabel">
              <th>Ağırlık / Hacim</th>
              <td>{{ product.weightLabel }}</td>
            </tr>
            <tr v-if="product.skt">
              <th>Son Kullanma Tarihi</th>
              <td>{{ product.skt }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="ptlb-desc-content">
        <p>Saat 16:00'ya kadar verilen siparişler aynı iş günü içinde kargoya teslim edilir. 999 TL ve üzeri siparişlerde kargo ücretsizdir.</p>
        <p>Ambalajı açılmamış ürünleri 14 gün içerisinde koşulsuz iade edebilirsiniz.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ptlb-prod-info {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  overflow: hidden;
  margin-top: 24px;
}

.ptlb-info-tabs {
  display: flex;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-soft);
}

.ptlb-tab-btn {
  border: none;
  background: transparent;
  padding: 14px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  font-family: inherit;
}

.ptlb-tab-btn.is-active {
  color: var(--color-primary);
  background: var(--color-white);
  border-bottom-color: var(--color-primary);
}

.ptlb-tab-body {
  padding: 20px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--color-text);
}

.ptlb-ingred {
  margin-top: 12px;
}

.ptlb-specs-table {
  width: 100%;
  border-collapse: collapse;
}

.ptlb-specs-table th,
.ptlb-specs-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

.ptlb-specs-table th {
  width: 220px;
  color: var(--color-text-muted);
  font-weight: 600;
}
</style>
