<script setup lang="ts">
import type { ApiResponse, CommunityPayload, HomePagePayload } from '~/types';
import AppSkeleton from '~/components/atoms/AppSkeleton.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import HeroSlider from '~/components/organisms/HeroSlider.vue';
import QuickCategoryGrid from '~/components/organisms/QuickCategoryGrid.vue';
import FeaturedBannersRow from '~/components/organisms/FeaturedBannersRow.vue';
import ProductCarousel from '~/components/organisms/ProductCarousel.vue';
import BrandCarousel from '~/components/organisms/BrandCarousel.vue';
import BlogCard from '~/components/molecules/BlogCard.vue';
import QaCard from '~/components/molecules/QaCard.vue';
import AdoptionCard from '~/components/molecules/AdoptionCard.vue';
import TrustPillar from '~/components/molecules/TrustPillar.vue';
import HomeBottomSeoSection from '~/components/organisms/HomeBottomSeoSection.vue';

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const { data, pending, error, refresh } = await useAsyncData('home-page-data', async () => {
  const [homeRes, commRes] = await Promise.all([
    $fetch<ApiResponse<HomePagePayload>>(`${apiBase}/home`),
    $fetch<ApiResponse<CommunityPayload>>(`${apiBase}/community`),
  ]);
  return {
    home: homeRes.data,
    community: commRes.data,
  };
});

useSeoMeta({
  title: "Petlebi.com | Türkiye'nin Online Petshop'u",
  description:
    "Kedi maması, köpek maması, kedi kumu, kuş, balık ve kemirgen ürünleri %100 orijinal ürün garantisi ve hızlı kargo ile Petlebi.com'da!",
  ogTitle: "Petlebi.com | Türkiye'nin Online Petshop'u",
  ogDescription:
    'Evcil dostlarınız için 1200+ orijinal ürün, yetkili satıcı güvencesi ve aynı gün kargo avantajı.',
  ogType: 'website',
});

const trustPillars = [
  { icon: 'shield', title: '%100 Orijinal Ürün', description: 'Tüm markaların yetkili satıcısı güvencesiyle' },
  { icon: 'truck', title: 'Aynı Gün Kargo', description: 'Saat 16:00’ya kadar verilen siparişlerde' },
  { icon: 'award', title: 'Para Puan Kazanın', description: 'Her alışverişte anında indirim puanı' },
  { icon: 'heart', title: 'Dostlarımıza Destek', description: 'Her siparişle pati dostlarına mama katkısı' },
];
</script>

<template>
  <div class="ptlb-home-page">
    <div v-if="pending" class="ptlb-container ptlb-home-skel">
      <AppSkeleton width="100%" height="340px" radius="14px" />
      <AppSkeleton width="100%" height="140px" radius="12px" />
      <AppSkeleton width="100%" height="320px" radius="12px" />
    </div>

    <div v-else-if="error || !data" class="ptlb-container ptlb-home-err">
      <h2>Vitrin verileri yüklenemedi</h2>
      <p>Katalog servisine bağlanırken bir sorun oluştu. Lütfen API sunucusunun çalıştığından emin olun.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>

    <div v-else class="ptlb-container ptlb-home-content">
      <HeroSlider :slides="data.home.heroSlides" />

      <QuickCategoryGrid :categories="data.home.quickCategories" />

      <FeaturedBannersRow :banners="data.home.featuredBanners" />

      <ProductCarousel
        title="Sizin İçin Seçtiklerimiz"
        subtitle="Evcil dostunuzun favorisi olmaya aday ürünler"
        :products="data.home.sections.selectedForYou"
        view-all-to="/cok-satanlar"
      />

      <ProductCarousel
        title="Bunlara da Bakmalısın"
        :products="data.home.sections.didYouMean"
        view-all-to="/kedi-mamasi"
      />

      <BrandCarousel title="Popüler Markalar" :brands="data.home.popularBrands" />

      <ProductCarousel
        title="Petlebi Güvencesiyle Çok Satanlar"
        :products="data.home.sections.bestSellers"
        view-all-to="/cok-satanlar"
      />

      <ProductCarousel
        title="Petlebi Tavsiyesi"
        :products="data.home.sections.petlebiTrust"
        view-all-to="/kopek-mamasi"
      />

      <section class="ptlb-pillars-row">
        <TrustPillar
          v-for="pil in trustPillars"
          :key="pil.title"
          :icon="pil.icon"
          :title="pil.title"
          :description="pil.description"
        />
      </section>

      <section v-if="data.community.blogPosts.length > 0" class="ptlb-home-comm">
        <div class="ptlb-comm-head">
          <h2>Pati Kulüp — Rehber &amp; Soru-Cevap</h2>
          <NuxtLink to="/pati-kulup" class="ptlb-comm-more">Tüm Yazılar →</NuxtLink>
        </div>
        <div class="ptlb-blog-grid">
          <BlogCard v-for="post in data.community.blogPosts.slice(0, 3)" :key="post.id" :post="post" />
        </div>
        <div v-if="data.community.qaItems.length > 0" class="ptlb-qa-strip">
          <QaCard v-for="qa in data.community.qaItems.slice(0, 2)" :key="qa.id" :item="qa" />
        </div>
      </section>

      <section v-if="data.community.adoptionListings.length > 0" class="ptlb-home-comm">
        <div class="ptlb-comm-head">
          <h2>Yuva Arayan Dostlarımız</h2>
          <NuxtLink to="/yuva-arayanlar" class="ptlb-comm-more">Tüm İlanlar →</NuxtLink>
        </div>
        <div class="ptlb-adopt-grid">
          <AdoptionCard
            v-for="pet in data.community.adoptionListings.slice(0, 4)"
            :key="pet.id"
            :listing="pet"
          />
        </div>
      </section>

      <HomeBottomSeoSection />
    </div>
  </div>
</template>

<style scoped>
.ptlb-home-page {
  padding: 18px 0 36px;
}

.ptlb-home-skel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ptlb-home-err {
  text-align: center;
  padding: 56px 20px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
}

.ptlb-home-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-pillars-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin: 22px 0;
}

.ptlb-home-comm {
  margin: 24px 0;
}

.ptlb-comm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.ptlb-comm-head h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.ptlb-comm-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
}

.ptlb-blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 14px;
}

.ptlb-qa-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.ptlb-adopt-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

@media (max-width: 960px) {
  .ptlb-pillars-row,
  .ptlb-adopt-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ptlb-blog-grid,
  .ptlb-qa-strip {
    grid-template-columns: 1fr;
  }
}
</style>
