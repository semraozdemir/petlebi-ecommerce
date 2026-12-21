<script setup lang="ts">
import { computed, ref } from 'vue';
import type { AdoptionListing, ApiResponse, CommunityPayload } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import AdoptionCard from '~/components/molecules/AdoptionCard.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import { useUiStore } from '~/stores/ui';

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;
const ui = useUiStore();

const typeFilter = ref('Tümü');
const selectedListing = ref<AdoptionListing | null>(null);

const { data, pending, error, refresh } = await useAsyncData('adoption-list', async () => {
  const res = await $fetch<ApiResponse<CommunityPayload>>(`${apiBase}/community`);
  return res.data.adoptionListings;
});

useSeoMeta({
  title: 'Yuva Arayan Dostlarımız | Petlebi.com',
  description: 'Ücretsiz sahiplendirme ilanları ile kedi ve köpek dostlarımıza sıcak bir yuva bulun.',
  ogTitle: 'Yuva Arayanlar | Petlebi.com',
  ogDescription: 'Ücretsiz evcil hayvan sahiplendirme ilanları.',
  ogType: 'website',
});

const visibleListings = computed(() => {
  const list = data.value || [];
  if (typeFilter.value === 'Tümü') return list;
  return list.filter((item) => item.species === typeFilter.value);
});

function contactOwner(item: AdoptionListing): void {
  selectedListing.value = item;
}

function sendApplication(): void {
  if (!selectedListing.value) return;
  ui.notify(`${selectedListing.value.name} için sahiplenme talebiniz iletildi.`, 'success');
  selectedListing.value = null;
}
</script>

<template>
  <div class="ptlb-container ptlb-adopt-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Yuva Arayanlar' }]" />

    <div class="ptlb-adopt-head">
      <div>
        <h1>Yuva Arayanlar ({{ visibleListings.length }})</h1>
        <p>Satın Alma, Sahiplen! Sevimli dostlarımıza ömürlük yuva olun.</p>
      </div>
      <div class="ptlb-adopt-filters">
        <button
          v-for="t in ['Tümü', 'Kedi', 'Köpek']"
          :key="t"
          type="button"
          :class="{ 'is-active': typeFilter === t }"
          @click="typeFilter = t"
        >
          {{ t }}
        </button>
      </div>
    </div>

    <div v-if="pending" class="ptlb-adopt-box">İlanlar yükleniyor...</div>
    <div v-else-if="error" class="ptlb-adopt-box">
      <p>Sahiplendirme ilanları yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <div v-else class="ptlb-adopt-grid">
      <AdoptionCard
        v-for="item in visibleListings"
        :key="item.id"
        :listing="item"
        @select="contactOwner"
      />
    </div>

    <AppModalBackdrop :open="Boolean(selectedListing)" @close="selectedListing = null">
      <div v-if="selectedListing" class="ptlb-adopt-modal">
        <h3>{{ selectedListing.name }} ({{ selectedListing.breed || selectedListing.species }})</h3>
        <p><strong>Şehir:</strong> {{ selectedListing.city }} • <strong>Yaş:</strong> {{ selectedListing.age }}</p>
        <p>{{ selectedListing.story }}</p>
        <div class="ptlb-adopt-modal-btns">
          <AppButton variant="ghost" @click="selectedListing = null">Kapat</AppButton>
          <AppButton variant="primary" @click="sendApplication">Sahiplenme Başvurusu Yap</AppButton>
        </div>
      </div>
    </AppModalBackdrop>
  </div>
</template>

<style scoped>
.ptlb-adopt-page {
  padding: 14px 0 44px;
}

.ptlb-adopt-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 14px 0 22px;
}

.ptlb-adopt-head h1 {
  margin: 0 0 4px;
  font-size: 22px;
}

.ptlb-adopt-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-adopt-filters {
  display: flex;
  gap: 8px;
}

.ptlb-adopt-filters button {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 20px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-adopt-filters button.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-adopt-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.ptlb-adopt-box {
  padding: 40px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

.ptlb-adopt-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(440px, 94vw);
  background: var(--color-white);
  border-radius: 14px;
  padding: 22px;
}

.ptlb-adopt-modal-btns {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}

@media (max-width: 960px) {
  .ptlb-adopt-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .ptlb-adopt-grid {
    grid-template-columns: 1fr;
  }
}
</style>
