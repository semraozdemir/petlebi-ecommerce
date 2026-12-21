<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ApiResponse, Brand } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import BrandTile from '~/components/molecules/BrandTile.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import AppButton from '~/components/atoms/AppButton.vue';

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const search = ref('');

const { data, pending, error, refresh } = await useAsyncData('all-brands', async () => {
  const res = await $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`);
  return res.data;
});

useSeoMeta({
  title: 'Popüler Markalar | Petlebi.com',
  description: 'Petlebi.com yetkili satıcısı olduğu dünya markaları ve evcil hayvan ürünleri.',
  ogTitle: 'Popüler Markalar | Petlebi.com',
  ogDescription: 'Petlebi.com yetkili satıcı markaları dizini.',
  ogType: 'website',
});

const filteredBrands = computed(() => {
  const list = data.value || [];
  const q = search.value.trim().toLocaleLowerCase('tr');
  if (!q) return list;
  return list.filter((b) => b.name.toLocaleLowerCase('tr').includes(q));
});
</script>

<template>
  <div class="ptlb-container ptlb-brands-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Popüler Markalar' }]" />

    <div class="ptlb-bp-head">
      <div>
        <h1>Markalar ({{ filteredBrands.length }})</h1>
        <p>Resmi distribütör güvenceli yetkili satıcı markalarımız</p>
      </div>
      <div class="ptlb-bp-search">
        <AppInput v-model="search" placeholder="Marka adı ara..." />
      </div>
    </div>

    <div v-if="pending" class="ptlb-bp-loading">Markalar yükleniyor...</div>
    <div v-else-if="error" class="ptlb-bp-err">
      <p>Marka dizini yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>
    <div v-else-if="filteredBrands.length === 0" class="ptlb-bp-empty">
      "{{ search }}" ile eşleşen marka bulunamadı.
    </div>
    <div v-else class="ptlb-bp-grid">
      <BrandTile v-for="brand in filteredBrands" :key="brand.slug" :brand="brand" />
    </div>
  </div>
</template>

<style scoped>
.ptlb-brands-page {
  padding: 14px 0 40px;
}

.ptlb-bp-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 14px 0 22px;
}

.ptlb-bp-head h1 {
  margin: 0 0 4px;
  font-size: 22px;
}

.ptlb-bp-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-bp-search {
  width: min(280px, 100%);
}

.ptlb-bp-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 14px;
}

.ptlb-bp-loading,
.ptlb-bp-err,
.ptlb-bp-empty {
  padding: 40px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

@media (max-width: 960px) {
  .ptlb-bp-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 560px) {
  .ptlb-bp-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
