<script setup lang="ts">
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';

useSeoMeta({
  title: 'İptal ve İade Koşulları | Petlebi.com',
  description: 'Petlebi.com 14 gün içerisinde koşulsuz iade, değişim ve sipariş iptal prosedürü.',
  ogTitle: 'İptal ve İade Koşulları | Petlebi.com',
  ogDescription: '14 gün içinde kolay iade ve değişim koşulları.',
  ogType: 'website',
});
</script>

<template>
  <div class="ptlb-container ptlb-legal-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'İade Koşulları' }]" />

    <article class="ptlb-legal-card">
      <h1>İptal, İade ve Değişim Koşulları</h1>
      <p>
        Petlebi.com'dan satın aldığınız tüm ürünleri teslim tarihinden itibaren <strong>14 gün</strong> içerisinde aşağıdaki koşullar çerçevesinde ücretsiz olarak iade edebilirsiniz.
      </p>
      <h2>İade Şartları</h2>
      <ul>
        <li>Ürünün orijinal ambalajının açılmamış, hasar görmemiş ve tekrar satılabilir durumda olması gerekmektedir.</li>
        <li>İade paketinin yanında faturanızı veya e-arşiv fatura numaranızı paylaşmanız süreci hızlandırır.</li>
        <li>Anlaşmalı kargo firmamız üzerinden oluşturulan iade kodu ile gönderim ücreti tarafımızca karşılanır.</li>
      </ul>
      <h2>Ücret İadesi Süreci</h2>
      <p>
        İade edilen ürün depolarımıza ulaşıp kontrol edildikten sonra en geç 3 iş günü içerisinde ödemeniz aynı ödeme yöntemine iade edilir.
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
