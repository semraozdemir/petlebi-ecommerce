<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Product, ProductReview } from '~/types';
import AppButton from '~/components/atoms/AppButton.vue';
import AppRatingStars from '~/components/atoms/AppRatingStars.vue';
import ReviewCard from '~/components/molecules/ReviewCard.vue';
import { useAuth } from '~/composables/useAuth';
import { useOrdersStore } from '~/stores/orders';
import { useUiStore } from '~/stores/ui';

interface Props {
  product: Product;
}

const props = defineProps<Props>();

const auth = useAuth();
const ordersStore = useOrdersStore();
const ui = useUiStore();

const ratingInput = ref(5);
const commentInput = ref('');
const showForm = ref(false);

const sampleReviews: ProductReview[] = [
  {
    id: 'rev-1',
    productTitle: props.product.title,
    productSlug: props.product.slug,
    author: 'Selin Y.',
    rating: 5,
    text: 'Paketleme çok özenliydi ve son kullanma tarihi oldukça ileri. Dostum severek kullanıyor.',
    date: '14 Kasım 2026',
    hasPhoto: true,
    helpful: 6,
  },
  {
    id: 'rev-2',
    productTitle: props.product.title,
    productSlug: props.product.slug,
    author: 'Burak K.',
    rating: 4,
    text: 'Aynı gün kargoya verildi, ertesi gün elime ulaştı. Orijinal ürün.',
    date: '02 Kasım 2026',
    hasPhoto: false,
    helpful: 3,
  },
];

const allReviews = computed<ProductReview[]>(() => {
  const userWritten: ProductReview[] = ordersStore.reviews
    .filter((r) => r.productId === props.product.id)
    .map((r) => ({
      id: r.id,
      author: r.author,
      date: r.date,
      rating: r.rating,
      hasPhoto: r.hasPhoto,
      text: r.text,
      helpful: r.helpful,
      productSlug: r.productSlug,
      productTitle: r.productTitle,
      userId: r.userId,
    }));
  return [...userWritten, ...sampleReviews];
});

function submitReview(): void {
  if (!auth.isAuthenticated.value) {
    ui.openDrawer('login');
    ui.notify('Yorum yazmak için lütfen giriş yapın.', 'info');
    return;
  }
  const text = commentInput.value.trim();
  if (text.length < 8) {
    ui.notify('Lütfen en az 8 karakterlik bir yorum yazın.', 'error');
    return;
  }
  ordersStore.addReview({
    productId: props.product.id,
    productTitle: props.product.title,
    productSlug: props.product.slug,
    productImage: props.product.image || props.product.images?.[0] || '',
    author: auth.user.value ? `${auth.user.value.firstName} ${auth.user.value.lastName.charAt(0)}.` : 'Petlebi Üyesi',
    rating: ratingInput.value,
    text,
    hasPhoto: false,
  });
  commentInput.value = '';
  showForm.value = false;
  ui.notify('Değerlendirmeniz kaydedildi.', 'success');
}
</script>

<template>
  <section class="ptlb-reviews-sec">
    <div class="ptlb-reviews-head">
      <div>
        <h2 class="ptlb-reviews-title">Ürün Değerlendirmeleri ({{ allReviews.length }})</h2>
        <AppRatingStars :rating="product.rating" :review-count="product.reviewCount" :show-score="true" />
      </div>
      <AppButton variant="outline" size="sm" @click="showForm = !showForm">
        {{ showForm ? 'Formu Kapat' : 'Yorum Yap' }}
      </AppButton>
    </div>

    <form v-if="showForm" class="ptlb-review-form" @submit.prevent="submitReview">
      <div class="ptlb-rf-row">
        <span>Puanınız:</span>
        <div class="ptlb-star-picker">
          <button
            v-for="s in 5"
            :key="s"
            type="button"
            class="ptlb-star-btn"
            :class="{ 'is-selected': s <= ratingInput }"
            @click="ratingInput = s"
          >
            ★
          </button>
        </div>
      </div>
      <textarea
        v-model="commentInput"
        rows="3"
        placeholder="Ürün hakkındaki deneyiminizi paylaşın..."
        class="ptlb-rf-textarea"
      />
      <div class="ptlb-rf-submit">
        <AppButton type="submit" variant="primary" size="sm">Yorumu Gönder</AppButton>
      </div>
    </form>

    <div class="ptlb-reviews-list">
      <ReviewCard v-for="rev in allReviews" :key="rev.id" :review="rev" />
    </div>
  </section>
</template>

<style scoped>
.ptlb-reviews-sec {
  margin-top: 28px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
  padding: 20px;
}

.ptlb-reviews-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.ptlb-reviews-title {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 700;
}

.ptlb-review-form {
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 14px;
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-rf-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
}

.ptlb-star-btn {
  border: none;
  background: none;
  font-size: 20px;
  color: #d1d5db;
  cursor: pointer;
}

.ptlb-star-btn.is-selected {
  color: #f5a623;
}

.ptlb-rf-textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 10px;
  font-family: inherit;
  font-size: 13px;
}

.ptlb-reviews-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
