<script setup lang="ts">
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import TrustPillar from '~/components/molecules/TrustPillar.vue';

useSeoMeta({
  title: 'Hakkımızda | Petlebi.com',
  description: "Türkiye'nin online petshop'u Petlebi.com'un kuruluş hikayesi, yetkili satıcı güvencesi ve patili dostlara desteği.",
  ogTitle: 'Hakkımızda | Petlebi.com',
  ogDescription: "Petlebi.com kuruluş hikayesi ve yetkili satıcı güvencesi.",
  ogType: 'website',
});

const pillars = [
  { icon: 'shield', title: '%100 Yetkili Satıcı', description: 'Tüm markalar resmi distribütör güvencelidir' },
  { icon: 'truck', title: 'Aynı Gün Kargo', description: 'İklimlendirilmiş depolardan hızlı sevkiyat' },
  { icon: 'award', title: 'Binlerce Mutlu Pati', description: 'Her siparişte sokaktaki dostlara destek' },
];
</script>

<template>
  <div class="ptlb-container ptlb-static-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Hakkımızda' }]" />

    <article class="ptlb-static-card">
      <h1>Hakkımızda — Petlebi.com</h1>
      <p class="ptlb-lead">
        Evcil hayvanların sağlıklı, mutlu ve uzun bir yaşam sürmeleri için %100 orijinal ürünleri doğrudan yetkili satıcı güvencesiyle Türkiye'nin dört bir yanına ulaştırıyoruz.
      </p>

      <div class="ptlb-static-pillars">
        <TrustPillar v-for="p in pillars" :key="p.title" :icon="p.icon" :title="p.title" :description="p.description" />
      </div>

      <h2>Misyonumuz ve Depolama Standartlarımız</h2>
      <p>
        Kedi maması, köpek maması, kedi kumu, akvaryum, kuş ve kemirgen kategorilerindeki tüm ürünlerimiz 24 saat sıcaklık ve nem kontrolü yapılan modern depolarımızda muhafaza edilmektedir. Son kullanma tarihi kontrolünden geçmeyen hiçbir ürün sevkiyata alınmaz.
      </p>

      <h2>Sosyal Sorumluluk: Yuva Arayanlar</h2>
      <p>
        "Satın Alma, Sahiplen" anlayışıyla kurduğumuz Yuva Arayanlar platformumuz üzerinden binlerce kedi ve köpeğin sıcak bir aileye kavuşmasına aracılık ediyoruz.
      </p>
    </article>
  </div>
</template>

<style scoped>
.ptlb-static-page {
  padding: 14px 0 48px;
}

.ptlb-static-card {
  margin-top: 14px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 28px;
  line-height: 1.7;
}

.ptlb-static-card h1 {
  margin: 0 0 10px;
  font-size: 24px;
}

.ptlb-static-card h2 {
  margin: 22px 0 8px;
  font-size: 18px;
}

.ptlb-lead {
  font-size: 15px;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.ptlb-static-pillars {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 20px 0;
}

@media (max-width: 760px) {
  .ptlb-static-pillars {
    grid-template-columns: 1fr;
  }
}
</style>
