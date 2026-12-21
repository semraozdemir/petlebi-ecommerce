<script setup lang="ts">
import { ref } from 'vue';
import AppIcon from '~/components/atoms/AppIcon.vue';

const expanded = ref<boolean>(false);
</script>

<template>
  <section class="ptlb-home-seo" aria-label="Petlebi Hakkında Bilgilendirme">
    <div class="ptlb-home-seo__body" :class="{ 'is-collapsed': !expanded }">
      <h2>Petlebi: Online Pet Shop ve Hayvanseverler Kulübü</h2>
      <p>
        Kedi, köpek, akvaryum, kuş ve kemirgen kategorilerinde binlerce ürün çeşidi sunan Petlebi demo platformu,
        yalnızca pratik bir online alışveriş deneyimi değil; aynı zamanda evcil hayvan sahiplerinin deneyim
        paylaştığı ve yuva arayan dostlarımıza ulaşabildiği bir topluluk alanı olarak tasarlanmıştır.
      </p>

      <h3>Minik Dostlarımızın İhtiyacı Olan Her Şey Tek Adreste!</h3>
      <p>
        Evcil dostlarınızın günlük beslenme, bakım ve oyun gereksinimlerini tek çatı altında kolayca
        karşılayabilirsiniz. Platformdaki katalog yapısında <strong>satışa sunulan tüm markalarda yetkili satıcı
        güvencesi ve son kullanma tarihi (SKT) şeffaflığı</strong> ön planda tutulmaktadır.
      </p>

      <h3>Kedinizin Tüm İhtiyaçlarını Karşılayan Kedi Pet Shop Ürünleri</h3>
      <p>
        Dengeli beslenme için seçkin markaların
        <NuxtLink to="/kedi-mamasi">kedi mamaları</NuxtLink>,
        <NuxtLink to="/kedi-odul-mamasi">ödül mamaları</NuxtLink> ve vitamin takviyeleri; günlük hijyen ve rahatlık
        için <NuxtLink to="/kedi-kumu">kedi kumları</NuxtLink>,
        <NuxtLink to="/kedi-tuvaleti">tuvaletleri</NuxtLink>,
        <NuxtLink to="/kedi-tirmalama-tahtasi">tırmalama tahtaları</NuxtLink> ve yatakları; tüy bakımı için
        <NuxtLink to="/kedi-sampuani">kedi şampuanları</NuxtLink> ile taraklar kolayca incelenebilir.
        <NuxtLink to="/kedi-mama-ve-su-kabi">Mama ve su kapları</NuxtLink>, eğlenceli
        <NuxtLink to="/kedi-oyuncaklari">kedi oyuncakları</NuxtLink> ve güvenli seyahat için
        <NuxtLink to="/kedi-tasima-cantasi">kedi taşıma çantaları</NuxtLink> da ilgili kategorilerde yer alır.
      </p>

      <h3>Köpek Pet Shop Ürünleri ile Köpeğinizin Konforu Artsın</h3>
      <p>
        Her yaş ve ırka uygun <NuxtLink to="/kopek-mamasi">köpek mamaları</NuxtLink> ile sağlıklı öğünler
        planlayabilir; dinlenme ve oyun saatleri için <NuxtLink to="/kopek-yataklari">köpek yatakları</NuxtLink>
        ve <NuxtLink to="/kopek-oyuncaklari">köpek oyuncakları</NuxtLink> arasından seçim yapabilirsiniz.
        Günlük yürüyüşlerde güvenlik sağlayan <NuxtLink to="/kopek-tasmalari-kayislari">köpek tasmaları</NuxtLink>
        ve diğer bakım ürünleri tek tıkla elinizin altında.
      </p>

      <h3>Kuş Pet Shop Ürünleri ile Minik Kanatlara Büyük Mutluluk</h3>
      <p>
        <NuxtLink to="/kus-yemleri">Kuş yemleri</NuxtLink>, vitamin destekleri ve kafes ekipmanları sayesinde kanatlı
        dostlarınızın günlük bakım rutini eksiksiz desteklenir.
        <NuxtLink to="/kus-oyuncaklari">Kuş oyuncakları</NuxtLink>, salıncaklar ve
        <NuxtLink to="/kus-gaga-taslari">gaga taşları</NuxtLink> ile kafes içi aktiviteyi artırabilirsiniz.
      </p>

      <h3>Kemirgenlerin Konforunu Artıran Kemirgen Pet Shop Ürünleri</h3>
      <p>
        Tavşan, hamster ve guinea pig dostlarımızın sağlıklı yaşam alanları için özel olarak gruplandırılmış yem,
        talaş, kemirme taşı, oyuncak ve kafes malzemelerine
        <NuxtLink to="/kemirgen-urunleri">kemirgen ürünlerine</NuxtLink> özel kategori sayfasından hızlıca
        ulaşabilirsiniz.
      </p>

      <h3>Ücretsiz Patili Dost Sahiplenme Platformu</h3>
      <p>
        Satın almak yerine bir cana ömürlük yuva açmak isteyenler için oluşturulan Yuva Arayanlar bölümünde ücretsiz
        <NuxtLink to="/yuva-arayanlar?tur=kedi">kedi sahiplendirme</NuxtLink> ve
        <NuxtLink to="/yuva-arayanlar?tur=kopek">köpek sahiplendirme</NuxtLink> ilanlarını inceleyebilir veya yeni
        bir ilan oluşturabilirsiniz.
      </p>

      <h3>Pet Shop Ürünlerini İndirimli ve Kampanyalı Fiyat Seçenekleri ile Keşfedin</h3>
      <p>
        Yıl boyunca sunulan sepet indirimleri ve kupon fırsatlarıyla bütçenizi koruyabilirsiniz.
        <NuxtLink to="/kisirlastirilmis-kedi-mamasi">Kısırlaştırılmış kedi mamalarından</NuxtLink> köpek bakım
        ürünlerine kadar tüm avantajları <NuxtLink to="/kampanyalar">kampanyalara</NuxtLink> özel sayfamızda takip
        edebilirsiniz.
      </p>
    </div>

    <button
      type="button"
      class="ptlb-home-seo__toggle"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <span>{{ expanded ? 'Gizle' : 'Devamını Oku' }}</span>
      <AppIcon :name="expanded ? 'chevron-up' : 'chevron-down'" :size="14" />
    </button>
  </section>
</template>

<style scoped>
.ptlb-home-seo {
  margin: 26px 0 6px;
  padding-top: 8px;
}

.ptlb-home-seo__body {
  position: relative;
}

.ptlb-home-seo__body.is-collapsed {
  max-height: 190px;
  overflow: hidden;
}

.ptlb-home-seo__body.is-collapsed::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 68px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0), #ffffff 90%);
  pointer-events: none;
}

.ptlb-home-seo__body h2 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: #222222;
}

.ptlb-home-seo__body h3 {
  margin: 16px 0 6px;
  font-size: 15px;
  font-weight: 700;
  color: #222222;
}

.ptlb-home-seo__body p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: #444444;
}

.ptlb-home-seo__body a {
  color: #333333;
  text-decoration: underline;
}

.ptlb-home-seo__body a:hover {
  color: var(--ptlb-primary);
}

.ptlb-home-seo__toggle {
  width: 100%;
  height: 36px;
  margin-top: 14px;
  border: 1px solid #d5d5d5;
  border-radius: 5px;
  background: #ffffff;
  color: #333333;
  font-size: 12.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.ptlb-home-seo__toggle:hover {
  background: #f9f9f9;
  border-color: #b5b5b5;
}
</style>
