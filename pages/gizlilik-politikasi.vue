<script setup lang="ts">
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';

useSeoMeta({
  title: 'Gizlilik Politikası ve KVKK | Petlebi.com',
  description: '6698 sayılı Kişisel Verilerin Korunması Kanunu aydınlatma metni ve çerez politikası.',
  ogTitle: 'Gizlilik Politikası ve KVKK | Petlebi.com',
  ogDescription: 'Petlebi.com KVKK aydınlatma metni ve gizlilik politikası.',
  ogType: 'website',
});
</script>

<template>
  <div class="ptlb-container ptlb-legal-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Gizlilik Politikası' }]" />

    <article class="ptlb-legal-card">
      <h1>Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
      <p>
        Petlebi.com olarak müşterilerimizin kişisel verilerinin güvenliğine önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında paylaşılan bilgiler yalnızca sipariş teslimatı, faturalandırma ve müşteri destek süreçlerinin yürütülmesi amacıyla işlenir.
      </p>
      <h2>Toplanan Veriler ve Saklama</h2>
      <p>
        Üyelik ve sipariş esnasında paylaştığınız ad, soyad, iletişim ve teslimat adresi bilgileriniz 256-bit SSL şifreleme ile korunur. Kredi kartı bilgileriniz sistemlerimizde hiçbir şekilde saklanmaz.
      </p>
      <h2>Çerez (Cookie) Kullanımı</h2>
      <p>
        Sepet deneyiminizi korumak, oturum durumunuzu hatırlamak ve site performansını ölçmek amacıyla zorunlu ve işlevsel çerezler kullanılmaktadır.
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
