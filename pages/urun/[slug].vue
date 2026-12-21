<script setup lang="ts">
import { computed } from 'vue';
import type { ApiResponse, ProductDetailPayload } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppSkeleton from '~/components/atoms/AppSkeleton.vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import ProductGallery from '~/components/organisms/ProductGallery.vue';
import ProductBuyBox from '~/components/organisms/ProductBuyBox.vue';
import ProductInfoSections from '~/components/organisms/ProductInfoSections.vue';
import ProductReviewsSection from '~/components/organisms/ProductReviewsSection.vue';
import ProductCarousel from '~/components/organisms/ProductCarousel.vue';
import StickyPurchaseBar from '~/components/organisms/StickyPurchaseBar.vue';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const slug = computed(() => String(route.params.slug || ''));

const { data, pending, error, refresh } = await useAsyncData(
  () => `product-${slug.value}`,
  async () => {
    const res = await $fetch<ApiResponse<ProductDetailPayload>>(`${apiBase}/products/${slug.value}`);
    return res.data;
  },
  {
    watch: [slug],
  },
);

const product = computed(() => data.value?.product || null);

useSeoMeta({
  title: () => (product.value ? `${product.value.title} | Petlebi.com` : 'Ürün Detayı | Petlebi.com'),
  description: () =>
    product.value
      ? `${product.value.brand} ${product.value.title} en avantajlı fiyatla Petlebi.com'da.`
      : 'Petlebi.com ürün detay sayfası.',
  ogTitle: () => (product.value ? `${product.value.title} | Petlebi.com` : 'Petlebi.com'),
  ogDescription: () =>
    product.value
      ? `${product.value.brand} yetkili satıcı güvencesi ve hızlı kargo ile ${product.value.title}.`
      : 'Petlebi.com ürün detay sayfası.',
  ogImage: () => product.value?.image || '',
  ogType: 'website',
});

const breadcrumbs = computed(() => {
  if (!product.value) return [{ label: 'Anasayfa', to: '/' }];
  return [
    { label: 'Anasayfa', to: '/' },
    { label: product.value.categoryPath?.[0] || product.value.brand || 'Ürünler', to: `/${product.value.categorySlug || 'kedi-mamasi'}` },
    { label: product.value.title },
  ];
});
</script>

<template>
  <div class="ptlb-prod-detail-page">
    <div v-if="pending" class="ptlb-container ptlb-pd-skel">
      <AppSkeleton width="40%" height="20px" radius="4px" />
      <div class="ptlb-pd-grid">
        <AppSkeleton width="100%" height="380px" radius="12px" />
        <AppSkeleton width="100%" height="380px" radius="12px" />
      </div>
    </div>

    <div v-else-if="error || !product" class="ptlb-container ptlb-pd-err">
      <h2>Ürün bulunamadı</h2>
      <p>İstediğiniz ürün satıştan kaldırılmış veya bağlantı hatalı olabilir.</p>
      <div class="ptlb-pd-err-btns">
        <AppButton variant="outline" @click="() => refresh()">Tekrar Dene</AppButton>
        <NuxtLink to="/">
          <AppButton variant="primary">Ana Sayfaya Dön</AppButton>
        </NuxtLink>
      </div>
    </div>

    <div v-else class="ptlb-container">
      <BreadcrumbNav :items="breadcrumbs" />

      <div class="ptlb-pd-grid">
        <ProductGallery :product="product" />
        <ProductBuyBox :product="product" />
      </div>

      <ProductInfoSections :product="product" />

      <ProductReviewsSection :product="product" />

      <ProductCarousel
        v-if="data && data.relatedProducts.length > 0"
        title="Benzer Ürünler"
        :products="data.relatedProducts"
        :view-all-to="`/${product.categorySlug || 'cok-satanlar'}`"
      />

      <StickyPurchaseBar :product="product" />
    </div>
  </div>
</template>

<style scoped>
.ptlb-prod-detail-page {
  padding: 12px 0 84px;
}

.ptlb-pd-skel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ptlb-pd-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  margin-top: 14px;
  align-items: start;
}

.ptlb-pd-err {
  text-align: center;
  padding: 56px 20px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-white);
}

.ptlb-pd-err-btns {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

@media (max-width: 860px) {
  .ptlb-pd-grid {
    grid-template-columns: 1fr;
  }
}
</style>
