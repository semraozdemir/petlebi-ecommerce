<script setup lang="ts">
import { ref, watch } from 'vue';
import type { ApiResponse, CommunityPayload } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import BlogCard from '~/components/molecules/BlogCard.vue';
import QaCard from '~/components/molecules/QaCard.vue';
import AppButton from '~/components/atoms/AppButton.vue';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const activeTab = ref<'blog' | 'qa' | 'breeds'>('blog');

function resolveTab(raw: unknown): 'blog' | 'qa' | 'breeds' {
  const val = String(raw || '').toLowerCase();
  if (val === 'qa' || val === 'soru-cevap') return 'qa';
  if (val === 'breeds' || val === 'irklar') return 'breeds';
  return 'blog';
}

watch(
  () => route.query.tab,
  (tab) => {
    activeTab.value = resolveTab(tab);
  },
  { immediate: true },
);

const { data, pending, error, refresh } = await useAsyncData('pati-kulup', async () => {
  const res = await $fetch<ApiResponse<CommunityPayload>>(`${apiBase}/community`);
  return res.data;
});

useSeoMeta({
  title: 'Pati Kulüp — Blog, Soru-Cevap ve Irk Rehberi | Petlebi.com',
  description: 'Evcil hayvan bakımı, beslenmesi ve ırk özellikleri hakkında uzman içerikler.',
  ogTitle: 'Pati Kulüp | Petlebi.com',
  ogDescription: 'Evcil hayvan bakımı, beslenmesi ve ırk rehberi.',
  ogType: 'website',
});
</script>

<template>
  <div class="ptlb-container ptlb-club-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Pati Kulüp' }]" />

    <div class="ptlb-club-head">
      <div>
        <h1>Pati Kulüp</h1>
        <p>Kedi ve köpek sahipleri için uzman rehberler, veteriner yanıtları ve ırk ansiklopedisi</p>
      </div>
      <div class="ptlb-club-tabs">
        <button type="button" :class="{ 'is-active': activeTab === 'blog' }" @click="activeTab = 'blog'">
          Blog Yazıları
        </button>
        <button type="button" :class="{ 'is-active': activeTab === 'qa' }" @click="activeTab = 'qa'">
          Soru &amp; Cevap
        </button>
        <button type="button" :class="{ 'is-active': activeTab === 'breeds' }" @click="activeTab = 'breeds'">
          Irk Rehberi
        </button>
      </div>
    </div>

    <div v-if="pending" class="ptlb-club-box">İçerikler yükleniyor...</div>
    <div v-else-if="error || !data" class="ptlb-club-box">
      <p>Pati Kulüp içerikleri yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <div v-else-if="activeTab === 'blog'" class="ptlb-blog-grid">
      <BlogCard v-for="post in data.blogPosts" :key="post.id" :post="post" />
      <div v-if="!data.blogPosts.length" class="ptlb-club-box">Henüz blog yazısı bulunmuyor.</div>
    </div>

    <div v-else-if="activeTab === 'qa'" class="ptlb-qa-grid">
      <QaCard v-for="qa in data.qaItems" :key="qa.id" :item="qa" />
      <div v-if="!data.qaItems.length" class="ptlb-club-box">Henüz soru-cevap kaydı bulunmuyor.</div>
    </div>

    <div v-else class="ptlb-breeds-grid">
      <div v-for="b in data.breedsGuide" :key="b.name" class="ptlb-breed-card">
        <span class="ptlb-breed-type">{{ b.type }} • {{ b.lifeSpan }}</span>
        <h3>{{ b.name }}</h3>
        <p><strong>Özellikler:</strong> {{ b.traits }}</p>
        <p><strong>Beslenme Notu:</strong> {{ b.dietNote }}</p>
      </div>
      <div v-if="!data.breedsGuide.length" class="ptlb-club-box">Irk rehberi kaydı bulunmuyor.</div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-club-page {
  padding: 14px 0 44px;
}

.ptlb-club-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 14px 0 22px;
}

.ptlb-club-head h1 {
  margin: 0 0 4px;
  font-size: 22px;
}

.ptlb-club-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-club-tabs {
  display: flex;
  gap: 8px;
}

.ptlb-club-tabs button {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 20px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-club-tabs button.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-blog-grid,
.ptlb-breeds-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.ptlb-qa-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.ptlb-breed-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  padding: 16px;
}

.ptlb-breed-type {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-primary);
}

.ptlb-breed-card h3 {
  margin: 4px 0 8px;
  font-size: 16px;
}

.ptlb-breed-card p {
  margin: 4px 0;
  font-size: 13px;
}

.ptlb-club-box {
  padding: 40px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

@media (max-width: 860px) {
  .ptlb-blog-grid,
  .ptlb-qa-grid,
  .ptlb-breeds-grid {
    grid-template-columns: 1fr;
  }
}
</style>
