<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ApiResponse, Campaign, InstallmentBank } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import CampaignCard from '~/components/molecules/CampaignCard.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { useUiStore } from '~/stores/ui';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;
const ui = useUiStore();

const activeTab = ref('tumu');
const tabs = [
  { key: 'tumu', label: 'Tüm Kampanyalar' },
  { key: 'gunun', label: 'Günün Fırsatları' },
  { key: 'kedi', label: 'Kedi' },
  { key: 'kopek', label: 'Köpek' },
  { key: 'uygulama', label: 'Mobil Uygulama' },
  { key: 'diger', label: 'Akvaryum & Kuş' },
];

const validTabKeys = new Set(tabs.map((t) => t.key));

watch(
  () => route.query.tab,
  (raw) => {
    const val = String(raw || '').toLowerCase();
    if (val === 'ayin' || !val) {
      activeTab.value = 'tumu';
    } else if (validTabKeys.has(val)) {
      activeTab.value = val;
    } else {
      activeTab.value = 'tumu';
    }
  },
  { immediate: true },
);

const { data, pending, error, refresh } = await useAsyncData('campaigns-page', async () => {
  const res = await $fetch<ApiResponse<{ campaigns: Campaign[]; installmentBanks: InstallmentBank[] }>>(
    `${apiBase}/campaigns`,
  );
  return res.data;
});

useSeoMeta({
  title: 'Kampanyalar ve İndirim Fırsatları | Petlebi.com',
  description: 'Kedi, köpek ve mobil uygulama özel indirim kuponları ve taksit avantajları.',
  ogTitle: 'Kampanyalar ve İndirim Fırsatları | Petlebi.com',
  ogDescription: 'Güncel evcil hayvan ürünleri indirimleri ve kampanyaları.',
  ogType: 'website',
});

const visibleCampaigns = computed(() => {
  const list = data.value?.campaigns || [];
  if (activeTab.value === 'tumu') return list;
  return list.filter((c) => c.category === activeTab.value);
});

function copyCode(code: string): void {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  ui.notify(`"${code}" kupon kodu kopyalandı!`, 'success');
}
</script>

<template>
  <div class="ptlb-container ptlb-camp-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Kampanyalar' }]" />

    <div class="ptlb-camp-head">
      <h1>Kampanyalar ve Fırsatlar</h1>
      <div class="ptlb-camp-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          class="ptlb-camp-tab"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div v-if="pending" class="ptlb-camp-loading">Kampanyalar yükleniyor...</div>
    <div v-else-if="error" class="ptlb-camp-err">
      <p>Kampanyalar yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <template v-else>
      <div v-if="visibleCampaigns.length" class="ptlb-camp-grid">
        <CampaignCard
          v-for="camp in visibleCampaigns"
          :key="camp.id"
          :campaign="camp"
          @copy-code="copyCode"
        />
      </div>
      <div v-else class="ptlb-camp-err">
        <p>Bu kategoride aktif kampanya bulunamadı.</p>
        <AppButton variant="outline" @click="activeTab = 'tumu'">Tüm Kampanyaları Gör</AppButton>
      </div>

      <section v-if="data?.installmentBanks?.length" class="ptlb-inst-sec">
        <h2>Anlaşmalı Banka ve Taksit Avantajları</h2>
        <div class="ptlb-inst-grid">
          <div v-for="bank in data.installmentBanks" :key="bank.name" class="ptlb-inst-card">
            <h3 :style="{ color: bank.color }">{{ bank.name }}</h3>
            <p>2, 3 ve 6 ay taksit seçenekleriyle güvenli alışveriş.</p>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.ptlb-camp-page {
  padding: 14px 0 44px;
}

.ptlb-camp-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 14px 0 22px;
}

.ptlb-camp-head h1 {
  margin: 0;
  font-size: 22px;
}

.ptlb-camp-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ptlb-camp-tab {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 20px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-camp-tab.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-camp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.ptlb-inst-sec {
  margin-top: 32px;
}

.ptlb-inst-sec h2 {
  font-size: 18px;
  margin-bottom: 14px;
}

.ptlb-inst-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.ptlb-inst-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  padding: 16px;
}

.ptlb-inst-card h3 {
  margin: 0 0 6px;
  font-size: 16px;
}

.ptlb-inst-card p {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-camp-loading,
.ptlb-camp-err {
  padding: 40px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

@media (max-width: 860px) {
  .ptlb-camp-grid,
  .ptlb-inst-grid {
    grid-template-columns: 1fr;
  }
}
</style>
