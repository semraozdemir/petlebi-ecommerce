<script setup lang="ts">
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';

useSeoMeta({
  title: 'Kullanım Koşulları | Petlebi.com',
  description: 'Petlebi.com üyelik sözleşmesi ve web sitesi kullanım şartları.',
  ogTitle: 'Kullanım Koşulları | Petlebi.com',
  ogDescription: 'Petlebi.com web sitesi kullanım şartları ve üyelik sözleşmesi.',
  ogType: 'website',
});
</script>

<template>
  <div class="ptlb-container ptlb-legal-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Kullanım Koşulları' }]" />

    <article class="ptlb-legal-card">
      <h1>Web Sitesi Kullanım Koşulları</h1>
      <p>
        Petlebi.com web sitesini ziyaret eden ve alışveriş yapan tüm kullanıcılar aşağıda yer alan kullanım şartlarını kabul etmiş sayılır.
      </p>
      <h2>Fikri Mülkiyet Hakları</h2>
      <p>
        Bu web sitesindeki tüm marka logoları, ürün açıklamaları, görseller ve yazılım altyapısı eğitim/demo projesi kapsamında Petlebi.com arayüz standartları referans alınarak hazırlanmıştır.
      </p>
      <h2>Sipariş ve Fiyatlandırma</h2>
      <p>
        Kampanya indirimleri ve Para Puan uygulamaları ilan edilen geçerlilik tarihleri ve stok miktarları ile sınırlıdır.
      </p>
    </article>
  </div>
</template>

<style scoped>
.ptlb-legal-page {
  padding: 14px 0 48px;
}

.ptlb-legal-card {
  margin-top: 14px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 28px;
  line-height: 1.7;
}

.ptlb-legal-card h1 {
  margin: 0 0 12px;
  font-size: 22px;
}

.ptlb-legal-card h2 {
  margin: 20px 0 8px;
  font-size: 17px;
}
</style>
