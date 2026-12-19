<template>
  <div ref="rootRef" class="ptlb-search" :class="{ 'ptlb-search--active': isOpen }">
    <div v-if="isOpen" class="ptlb-search__backdrop" @click="isOpen = false" />

    <form class="ptlb-search__form" @submit.prevent="submitSearch">
      <input
        ref="inputRef"
        v-model="query"
        type="text"
        autocomplete="off"
        maxlength="200"
        class="ptlb-search__input"
        :placeholder="typedPlaceholder"
        aria-label="Ürün, marka veya kategori ara"
        @focus="isOpen = true"
        @input="$emit('query-change', query)"
      />
      <button
        v-if="query.length > 0"
        type="button"
        class="ptlb-search__clear"
        aria-label="Temizle"
        @click="clearQuery"
      >
        <AppIcon name="close" :size="15" />
      </button>
      <button type="submit" class="ptlb-search__btn" aria-label="Ara">
        <AppIcon name="search" :size="18" />
      </button>
    </form>

    <div v-if="isOpen" class="ptlb-search__dropdown">
      <template v-if="query.trim().length === 0">
        <div class="ptlb-search__group">
          <div class="ptlb-search__section-title">Popüler Kategoriler</div>
          <div class="ptlb-search__pills">
            <NuxtLink
              v-for="cat in popularCategories"
              :key="cat.to"
              :to="cat.to"
              class="ptlb-search__pill"
              @click="isOpen = false"
            >
              <AppIcon name="search" :size="13" class="ptlb-search__pill-icon" />
              <span>{{ cat.label }}</span>
            </NuxtLink>
          </div>
        </div>

        <div class="ptlb-search__group">
          <div class="ptlb-search__section-title">Popüler Markalar</div>
          <div class="ptlb-search__pills">
            <button
              v-for="brand in popularBrands"
              :key="brand"
              type="button"
              class="ptlb-search__pill"
              @click="selectSuggestion(brand)"
            >
              <AppIcon name="search" :size="13" class="ptlb-search__pill-icon" />
              <span>{{ brand }}</span>
            </button>
          </div>
        </div>

        <div v-if="recommendedItems.length" class="ptlb-search__group ptlb-search__group--last">
          <div class="ptlb-search__section-title">Sizin İçin Seçtiklerimiz</div>
          <div class="ptlb-search__rec-wrap">
            <div ref="recTrackRef" class="ptlb-search__rec-track no-scrollbar">
              <div v-for="item in recommendedItems" :key="item.id" class="ptlb-search__rec-card">
                <NuxtLink
                  :to="`/urun/${item.slug}`"
                  class="ptlb-search__rec-img-wrap"
                  @click="isOpen = false"
                >
                  <img
                    :src="item.image"
                    :alt="item.title"
                    referrerpolicy="no-referrer"
                    class="ptlb-search__rec-img"
                  />
                </NuxtLink>
                <div class="ptlb-search__rec-body">
                  <NuxtLink
                    :to="`/urun/${item.slug}`"
                    class="ptlb-search__rec-title line-clamp-3"
                    @click="isOpen = false"
                  >
                    {{ item.title }}
                  </NuxtLink>
                  <div v-if="item.reviewCount > 0 && item.rating > 0" class="ptlb-search__rec-rating">
                    <AppRatingStars :rating="item.rating" :review-count="item.reviewCount" size="sm" />
                  </div>
                  <div class="ptlb-search__rec-bottom">
                    <div class="ptlb-search__rec-prices">
                      <span v-if="item.oldPrice > item.price" class="ptlb-search__rec-old">
                        {{ formatPrice(item.oldPrice) }}
                      </span>
                      <span class="ptlb-search__rec-price-line">
                        <span v-if="item.oldPrice > item.price" class="ptlb-search__rec-sepette">Sepette</span>
                        <strong class="ptlb-search__rec-price">{{ formatPrice(item.price) }}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      class="ptlb-search__rec-cart"
                      aria-label="Sepete Ekle"
                      @click.stop="emitAddRec(item)"
                    >
                      <AppIcon name="cart-plus" :size="14" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <button
              type="button"
              class="ptlb-search__rec-next"
              aria-label="Sonraki önerilen ürünler"
              @click="scrollRec(260)"
            >
              <AppIcon name="chevron-right" :size="16" />
            </button>
          </div>
        </div>
      </template>

      <template v-else>
        <div v-if="matchedProducts.length" class="ptlb-search__results">
          <div class="ptlb-search__section-title">Arama Sonuçları ({{ matchedProducts.length }})</div>
          <NuxtLink
            v-for="item in matchedProducts.slice(0, 5)"
            :key="item.id"
            :to="`/urun/${item.slug}`"
            class="ptlb-search__item"
            @click="isOpen = false"
          >
            <img :src="item.image" :alt="item.title" referrerpolicy="no-referrer" class="ptlb-search__thumb" />
            <div class="ptlb-search__meta">
              <span class="ptlb-search__title line-clamp-1">{{ item.title }}</span>
              <span class="ptlb-search__price">{{ formatPrice(item.price) }}</span>
            </div>
          </NuxtLink>
          <button type="button" class="ptlb-search__all" @click="submitSearch">
            "{{ query }}" ile ilgili tüm sonuçları göster
          </button>
        </div>
        <div v-else class="ptlb-search__empty">
          "{{ query }}" ile eşleşen ürün bulunamadı.
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import AppRatingStars from '~/components/atoms/AppRatingStars.vue'
import type { Product } from '~/types'
import { formatPrice } from '~/utils/formatters'

withDefaults(
  defineProps<{
    popularCategories?: Array<{ label: string; to: string }>
    popularBrands?: string[]
    recommendedItems?: Product[]
    matchedProducts?: Product[]
  }>(),
  {
    popularCategories: () => [
      { label: 'Kedi Maması', to: '/kedi-mamasi' },
      { label: 'Köpek Maması', to: '/kopek-mamasi' },
      { label: 'Kedi Kumu', to: '/kedi-kumu' },
      { label: 'Kedi Konservesi', to: '/kedi-konserve-mamasi' },
      { label: 'Köpek Konservesi', to: '/kopek-konserve-mamasi' },
      { label: 'Kedi Ödülü', to: '/kedi-odul-mamasi' }
    ],
    popularBrands: () => [
      'Royal Canin',
      'N&D',
      "Hill's",
      'Petlebi',
      "Vet's Plus",
      'Brit Care',
      'Rimba',
      'Pro Plan',
      'Acana',
      'Wanpy',
      'M-PETS',
      'Orijen',
      'GimCat'
    ],
    recommendedItems: () => [],
    matchedProducts: () => []
  }
)

const emit = defineEmits<{
  'query-change': [q: string]
  search: [q: string]
  'add-to-cart': [product: Product]
}>()

const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const recTrackRef = ref<HTMLElement | null>(null)
const query = ref<string>('')
const isOpen = ref<boolean>(false)

const typewriterTerms = [
  'Kedi Maması',
  'Köpek Maması',
  'Kedi Kumu',
  'Pro Plan',
  "Vet's Plus",
  'Royal Canin',
  "Hill's"
]
const typedPlaceholder = ref<string>(typewriterTerms[0] || 'Kedi Maması')
let typeTimer: ReturnType<typeof setTimeout> | null = null
let termIdx = 0
let charIdx = typedPlaceholder.value.length
let isDeleting = true

function tickTypewriter(): void {
  const current = typewriterTerms[termIdx] || 'Kedi Maması'
  if (isDeleting) {
    charIdx--
    typedPlaceholder.value = current.slice(0, Math.max(0, charIdx))
    if (charIdx <= 0) {
      isDeleting = false
      termIdx = (termIdx + 1) % typewriterTerms.length
      typeTimer = setTimeout(tickTypewriter, 320)
    } else {
      typeTimer = setTimeout(tickTypewriter, 55)
    }
  } else {
    charIdx++
    typedPlaceholder.value = current.slice(0, charIdx)
    if (charIdx >= current.length) {
      isDeleting = true
      typeTimer = setTimeout(tickTypewriter, 1800)
    } else {
      typeTimer = setTimeout(tickTypewriter, 95)
    }
  }
}

function submitSearch(): void {
  const q = query.value.trim()
  isOpen.value = false
  emit('search', q)
}

function selectSuggestion(term: string): void {
  query.value = term
  emit('query-change', term)
  submitSearch()
}

function clearQuery(): void {
  query.value = ''
  emit('query-change', '')
  inputRef.value?.focus()
}

function emitAddRec(item: Product): void {
  emit('add-to-cart', item)
  isOpen.value = false
}

function scrollRec(delta: number): void {
  recTrackRef.value?.scrollBy({ left: delta, behavior: 'smooth' })
}

function onOutsideClick(e: MouseEvent): void {
  const target = e.target as Node | null
  if (rootRef.value && target && !rootRef.value.contains(target)) {
    isOpen.value = false
  }
}

function onEsc(e: KeyboardEvent): void {
  if (e.key === 'Escape') isOpen.value = false
}

onMounted(() => {
  typeTimer = setTimeout(tickTypewriter, 1600)
  document.addEventListener('click', onOutsideClick)
  document.addEventListener('keydown', onEsc)
})

onBeforeUnmount(() => {
  if (typeTimer) clearTimeout(typeTimer)
  document.removeEventListener('click', onOutsideClick)
  document.removeEventListener('keydown', onEsc)
})
</script>

<style scoped>
.ptlb-search {
  position: relative;
  width: 100%;
  max-width: 580px;
}
.ptlb-search__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.36);
  z-index: 45;
}
.ptlb-search__form {
  position: relative;
  z-index: 50;
  display: flex;
  align-items: center;
  height: 44px;
  background-color: #f4f4f4;
  border: 1px solid transparent;
  border-radius: 48px;
  padding: 4px 4px 4px 16px;
  transition: background-color 0.2s ease, border-radius 0.2s ease, box-shadow 0.2s ease;
}
.ptlb-search--active .ptlb-search__form {
  background-color: #ffffff;
  border-color: #e8e8e8;
  border-bottom-color: #f0f0f0;
  border-radius: 22px 22px 0 0;
  box-shadow: 0 4px 12px rgba(26, 26, 26, 0.24);
}
.ptlb-search__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--ptlb-body-color);
  font-size: 14px;
}
.ptlb-search__input::placeholder {
  color: #777777;
}
.ptlb-search__clear {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #616161;
  margin-right: 4px;
}
.ptlb-search__clear:hover {
  background: #f0f0f0;
  color: var(--ptlb-body-color);
}
.ptlb-search__btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-body-color);
  background: #ffffff;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}
.ptlb-search--active .ptlb-search__btn {
  background: transparent;
}
.ptlb-search__btn:hover {
  background: #f4f4f4;
}
.ptlb-search__dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 50;
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-top: none;
  border-radius: 0 0 22px 22px;
  box-shadow: 0 10px 24px rgba(26, 26, 26, 0.22);
  padding: 16px 18px 18px;
}
.ptlb-search__group {
  margin-bottom: 16px;
}
.ptlb-search__group--last {
  margin-bottom: 0;
}
.ptlb-search__section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 10px;
}
.ptlb-search__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ptlb-search__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border: 1px solid #e8e8e8;
  border-radius: 5px;
  background: #ffffff;
  font-size: 12.5px;
  font-weight: 400;
  color: var(--ptlb-body-color);
  transition: background-color 0.15s ease;
}
.ptlb-search__pill:hover {
  background: #f4f4f4;
  color: var(--ptlb-body-color);
}
.ptlb-search__pill-icon {
  color: #616161;
  flex-shrink: 0;
}
.ptlb-search__rec-wrap {
  position: relative;
}
.ptlb-search__rec-track {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 1px;
}
.ptlb-search__rec-card {
  flex: 0 0 242px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border: 1px solid #e8e8e8;
  border-radius: 5px;
  background: #ffffff;
}
.ptlb-search__rec-img-wrap {
  flex: 0 0 76px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ptlb-search__rec-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.ptlb-search__rec-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ptlb-search__rec-title {
  font-size: 12px;
  line-height: 1.35;
  color: var(--ptlb-body-color);
}
.ptlb-search__rec-rating {
  display: flex;
  align-items: center;
}
.ptlb-search__rec-bottom {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px;
}
.ptlb-search__rec-prices {
  display: flex;
  flex-direction: column;
}
.ptlb-search__rec-old {
  font-size: 11px;
  color: #616161;
  text-decoration: line-through;
  line-height: 1.2;
}
.ptlb-search__rec-price-line {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}
.ptlb-search__rec-sepette {
  font-size: 10.5px;
  color: #0b6029;
}
.ptlb-search__rec-price {
  font-size: 13.5px;
  font-weight: 700;
  color: #0b6029;
}
.ptlb-search__rec-cart {
  width: 34px;
  height: 24px;
  border-radius: 50px;
  border: 1px solid #888888;
  background: #ffffff;
  color: #616161;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ptlb-search__rec-cart:hover {
  border-color: var(--ptlb-body-color);
  color: var(--ptlb-body-color);
}
.ptlb-search__rec-next {
  position: absolute;
  top: 50%;
  right: -6px;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-body-color);
}
.ptlb-search__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 5px;
}
.ptlb-search__item:hover {
  background: #f7f7f7;
}
.ptlb-search__thumb {
  width: 44px;
  height: 44px;
  object-fit: contain;
  border-radius: 4px;
  background: #f9f9f9;
  mix-blend-mode: multiply;
}
.ptlb-search__meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ptlb-search__title {
  font-size: 13px;
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-search__price {
  font-size: 13px;
  font-weight: 700;
  color: #0b6029;
}
.ptlb-search__all {
  width: 100%;
  margin-top: 8px;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #e8e8e8;
  background: #f7f7f7;
  color: var(--ptlb-body-color);
  font-weight: 600;
  font-size: 13px;
  text-align: center;
}
.ptlb-search__all:hover {
  background: #ededed;
}
.ptlb-search__empty {
  font-size: 13.5px;
  color: #616161;
  text-align: center;
  padding: 16px 0;
}
</style>
