<template>
  <article
    class="ptlb-product-card"
    :class="[`ptlb-product-card--${variant}`]"
  >
    <div class="ptlb-product-card__visual">
      <NuxtLink :to="`/urun/${product.slug}`" class="ptlb-product-card__img-link">
        <img
          :src="product.image"
          :alt="product.title"
          loading="lazy"
          referrerpolicy="no-referrer"
          class="ptlb-product-card__img"
        />
      </NuxtLink>

      <div v-if="variant === 'listing' && topStickers.length" class="ptlb-product-card__stickers-top">
        <span
          v-for="badge in topStickers"
          :key="badge"
          class="ptlb-sticker"
          :class="badge === 'Çok Satan' ? 'ptlb-sticker--bestseller' : 'ptlb-sticker--new'"
        >
          {{ badge }}
        </span>
      </div>

      <div v-if="variant === 'listing' && (hasFastDelivery || hasFreeShipping)" class="ptlb-product-card__stickers-bottom">
        <span v-if="hasFastDelivery" class="ptlb-sticker-edge ptlb-sticker-edge--fast">
          Hızlı Teslimat
        </span>
        <span v-if="hasFreeShipping" class="ptlb-sticker-edge ptlb-sticker-edge--free">
          Kargo Bedava
        </span>
      </div>

      <div class="ptlb-product-card__actions-top">
        <button
          type="button"
          class="ptlb-fav-btn"
          :class="{ 'is-active': isFavorite }"
          :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          :title="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click.stop.prevent="$emit('toggle-favorite', product.id)"
        >
          <AppIcon :name="isFavorite ? 'heart-filled' : 'heart'" :size="15" />
        </button>
        <button
          type="button"
          class="ptlb-quick-btn"
          title="Hızlı Önizleme"
          aria-label="Hızlı Önizleme"
          @click.stop.prevent="$emit('quick-view', product)"
        >
          <AppIcon name="eye" :size="14" />
        </button>
      </div>
    </div>

    <div class="ptlb-product-card__body">
      <div v-if="variant === 'listing' && giftCount > 0" class="ptlb-product-card__gift-bar">
        <span class="ptlb-gift-bar__count">
          <strong>+{{ giftCount }}</strong>
          <span>hediye</span>
        </span>
        <div class="ptlb-gift-bar__thumbs">
          <img
            v-for="(g, gi) in giftThumbs"
            :key="gi"
            :src="g.image"
            :alt="g.title"
            referrerpolicy="no-referrer"
            class="ptlb-gift-bar__thumb"
          />
        </div>
      </div>

      <NuxtLink
        :to="`/urun/${product.slug}`"
        class="ptlb-product-card__title line-clamp-3"
      >
        <template v-if="variant === 'listing' && titleParts.brandPrefix">
          <strong class="ptlb-product-card__brand">{{ titleParts.brandPrefix }}</strong>{{ titleParts.rest }}
        </template>
        <template v-else>{{ product.title }}</template>
      </NuxtLink>

      <div v-if="variant === 'listing' && product.features?.length" class="ptlb-product-card__features">
        <span
          v-for="feat in product.features.slice(0, 3)"
          :key="feat"
          class="ptlb-feat-chip"
        >
          {{ feat }}
        </span>
      </div>

      <div v-if="hasReviews" class="ptlb-product-card__reviews">
        <AppRatingStars
          :rating="product.rating"
          :review-count="product.reviewCount"
          size="sm"
        />
        <span
          v-if="variant === 'listing' && product.hasPhotoReviews"
          class="ptlb-photo-rev-icon"
          title="Fotoğraflı değerlendirmeler mevcut"
          aria-hidden="true"
        >
          <AppIcon name="camera" :size="13" />
        </span>
      </div>

      <template v-if="variant === 'carousel'">
        <div class="ptlb-product-card__carousel-prices">
          <AppPrice
            layout="stacked"
            :price="product.price"
            :old-price="product.oldPrice"
            :cart-discount-percent="product.cartDiscountPercent"
          />
        </div>

        <button
          type="button"
          class="ptlb-product-card__cart-pill"
          aria-label="Sepete Ekle"
          title="Sepete Ekle"
          @click="$emit('add-to-cart', product)"
        >
          <AppIcon name="cart-plus" :size="16" />
        </button>
      </template>

      <template v-else>
        <div class="ptlb-product-card__listing-bottom">
          <AppPrice
            layout="listing"
            :price="product.price"
            :old-price="product.oldPrice"
            :cart-discount-percent="product.cartDiscountPercent"
          />

          <p v-if="product.promoNote" class="ptlb-product-card__promo-note">
            {{ product.promoNote }}
          </p>
          <p v-else-if="product.lowestPriceNote" class="ptlb-product-card__lowest-note">
            <span>↓ {{ product.lowestPriceNote }}</span>
          </p>

          <button
            type="button"
            class="ptlb-product-card__add-full"
            @click="$emit('add-to-cart', product)"
          >
            <AppIcon name="cart-plus" :size="15" />
            <span>Sepete Ekle</span>
          </button>
        </div>
      </template>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import AppRatingStars from '~/components/atoms/AppRatingStars.vue'
import AppPrice from '~/components/atoms/AppPrice.vue'
import type { Product, ProductGift } from '~/types'

const props = withDefaults(
  defineProps<{
    product: Product
    variant?: 'carousel' | 'listing'
    isFavorite?: boolean
  }>(),
  {
    variant: 'listing',
    isFavorite: false
  }
)

defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [productId: number]
  'quick-view': [product: Product]
}>()

const hasReviews = computed<boolean>(
  () => Number(props.product.reviewCount) > 0 && Number(props.product.rating) > 0
)

const topStickers = computed<string[]>(() =>
  (props.product.badges || []).filter((b) => b === 'Çok Satan' || b === 'Yeni').slice(0, 1)
)

const hasFastDelivery = computed<boolean>(() =>
  (props.product.badges || []).includes('Hızlı Teslimat')
)

const hasFreeShipping = computed<boolean>(
  () => (props.product.badges || []).includes('Kargo Bedava') || Number(props.product.price) >= 999
)

const giftCount = computed<number>(() => props.product.giftCount || 0)
const giftThumbs = computed<ProductGift[]>(() => (props.product.gifts || []).slice(0, 3))

const titleParts = computed<{ brandPrefix: string; rest: string }>(() => {
  const title = props.product.title || ''
  const brand = props.product.brand || ''
  if (brand && title.toLowerCase().startsWith(brand.toLowerCase())) {
    return {
      brandPrefix: title.slice(0, brand.length),
      rest: title.slice(brand.length)
    }
  }
  return { brandPrefix: '', rest: title }
})
</script>

<style scoped>
.ptlb-product-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 5px;
  overflow: hidden;
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
  height: 100%;
}
.ptlb-product-card:hover {
  border-color: #dcdcdc;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.07);
}
.ptlb-product-card--carousel {
  min-height: 352px;
}
.ptlb-product-card--carousel .ptlb-product-card__visual {
  position: relative;
  width: 100%;
  height: 196px;
  background: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  overflow: hidden;
}
.ptlb-product-card--carousel .ptlb-product-card__body {
  position: relative;
  flex: 1 1 auto;
  min-height: 148px;
  display: flex;
  flex-direction: column;
  padding: 8px 8px 10px;
}
.ptlb-product-card--carousel .ptlb-product-card__title {
  font-size: 13px;
  font-weight: 400;
  color: var(--ptlb-body-color);
  line-height: 1.4;
  margin-bottom: 6px;
  word-break: break-word;
}
.ptlb-product-card--carousel .ptlb-product-card__reviews {
  margin-top: 0;
  margin-bottom: 8px;
  display: inline-flex;
  align-items: center;
}
.ptlb-product-card__carousel-prices {
  margin-top: auto;
  min-height: 53px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-right: 52px;
}
.ptlb-product-card__cart-pill {
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 46px;
  height: 28px;
  border-radius: 50px;
  border: 1px solid #888888;
  background: #ffffff;
  color: #616161;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.ptlb-product-card__cart-pill:hover {
  border: 2px solid var(--ptlb-body-color);
  color: var(--ptlb-body-color);
  background: #ffffff;
}
.ptlb-product-card--listing .ptlb-product-card__visual {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.96;
  background: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  overflow: hidden;
}
.ptlb-product-card--listing .ptlb-product-card__body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  padding: 10px 10px 12px;
  gap: 6px;
}
.ptlb-product-card--listing .ptlb-product-card__title {
  font-size: 13px;
  font-weight: 400;
  color: var(--ptlb-body-color);
  line-height: 1.4;
  min-height: 54px;
  word-break: break-word;
}
.ptlb-product-card__brand {
  font-weight: 600;
  color: var(--ptlb-body-color);
}
.ptlb-product-card__img-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
.ptlb-product-card__img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform 0.25s ease;
}
.ptlb-product-card:hover .ptlb-product-card__img {
  transform: scale(1.03);
}
.ptlb-product-card__title:hover {
  color: var(--ptlb-body-color);
  text-decoration: underline;
}
.ptlb-product-card__actions-top {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ptlb-fav-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-2);
  color: var(--ptlb-dark-gray);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: all var(--ptlb-transition-fast);
}
.ptlb-fav-btn:hover {
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
  transform: scale(1.06);
}
.ptlb-fav-btn.is-active {
  color: var(--ptlb-primary);
  border-color: #f8c4c5;
  background: #fff5f5;
}
.ptlb-quick-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-2);
  color: var(--ptlb-dark-gray);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  opacity: 0;
  transition: all var(--ptlb-transition-fast);
}
.ptlb-product-card:hover .ptlb-quick-btn {
  opacity: 1;
}
.ptlb-quick-btn:hover {
  border-color: var(--ptlb-primary);
  color: var(--ptlb-primary);
}
.ptlb-product-card__stickers-top {
  position: absolute;
  top: 8px;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 2;
  pointer-events: none;
}
.ptlb-sticker {
  display: inline-flex;
  align-items: center;
  font-size: 10.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 0 40px 40px 0;
  line-height: 1.4;
}
.ptlb-sticker--bestseller {
  background: #f58220;
  color: #ffffff;
}
.ptlb-sticker--new {
  background: #e31e24;
  color: #ffffff;
}
.ptlb-product-card__stickers-bottom {
  position: absolute;
  bottom: 8px;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  z-index: 2;
  pointer-events: none;
}
.ptlb-sticker-edge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.45;
  border-radius: 0 40px 40px 0;
}
.ptlb-sticker-edge--fast {
  background: #deffe9;
  color: #06772d;
  border: 1px solid #b2f0c7;
  border-left: none;
}
.ptlb-sticker-edge--free {
  background: #ffffff;
  color: #616161;
  border: 1px solid #e8e8e8;
  border-left: none;
}
.ptlb-product-card__gift-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 0 4px;
  border-bottom: 1px solid #f2f2f2;
}
.ptlb-gift-bar__count {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.05;
  color: #e31e24;
  font-size: 11px;
  flex-shrink: 0;
}
.ptlb-gift-bar__count strong {
  font-size: 12.5px;
  font-weight: 700;
}
.ptlb-gift-bar__thumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
}
.ptlb-gift-bar__thumb {
  width: 28px;
  height: 28px;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.ptlb-product-card__features {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.ptlb-feat-chip {
  font-size: 10.5px;
  font-weight: 500;
  color: #555555;
  background: #f5f5f5;
  border: 1px solid #ededed;
  border-radius: 4px;
  padding: 1px 6px;
  line-height: 1.45;
  white-space: nowrap;
}
.ptlb-product-card__reviews {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 16px;
}
.ptlb-photo-rev-icon {
  display: inline-flex;
  align-items: center;
  color: #888888;
}
.ptlb-product-card__listing-bottom {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ptlb-product-card__promo-note {
  font-size: 11px;
  font-weight: 600;
  color: #d95300;
  line-height: 1.25;
}
.ptlb-product-card__lowest-note {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #b91c1c;
  line-height: 1.25;
}
.ptlb-product-card__add-full {
  width: 100%;
  height: 34px;
  margin-top: 2px;
  border-radius: 5px;
  border: 1px solid #d5d5d5;
  background: #ffffff;
  color: var(--ptlb-body-color);
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.ptlb-product-card__add-full:hover {
  background: var(--ptlb-body-color);
  border-color: var(--ptlb-body-color);
  color: #ffffff;
}
</style>
