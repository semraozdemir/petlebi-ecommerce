<template>
  <header class="ptlb-header">
    <AppPromoBar />

    <div class="ptlb-header__main">
      <div class="ptlb-container ptlb-header__row">
        <div class="ptlb-header__left-mobile">
          <button
            type="button"
            class="ptlb-header__burger"
            aria-label="Menüyü aç"
            @click="uiStore.openMobileMenu"
          >
            <AppIcon name="menu" :size="22" />
          </button>
          <div class="ptlb-header__brand">
            <AppLogo :width="140" />
          </div>
        </div>

        <div class="ptlb-header__search">
          <SearchBar
            :recommended-items="recommendedItems"
            :matched-products="matchedProducts"
            @query-change="searchText = $event"
            @search="onSearchSubmit"
            @add-to-cart="onQuickAddToCart"
          />
        </div>

        <div class="ptlb-header__utils">
          <template v-if="!authStore.isAuthenticated">
            <NuxtLink to="/uye-ol" class="ptlb-header__util-link">Üye Ol</NuxtLink>
            <button
              type="button"
              class="ptlb-header__util-link"
              @click="onLoginClick"
            >
              Giriş Yap
            </button>
          </template>
          <template v-else>
            <NuxtLink to="/hesabim" class="ptlb-header__util-link ptlb-header__account">
              <AppIcon name="user" :size="18" />
              <span>{{ authStore.user?.firstName }}</span>
            </NuxtLink>
            <NuxtLink to="/hesabim/favorilerim" class="ptlb-header__util-link" title="Favorilerim">
              <AppIcon name="heart" :size="18" />
              <span class="ptlb-header__util-text">Favoriler</span>
            </NuxtLink>
          </template>

          <div
            class="ptlb-header__dropdown-host"
            :class="{ 'is-open': activePopover === 'help' }"
            @mouseenter="openPopover('help')"
            @mouseleave="scheduleClosePopover"
          >
            <NuxtLink to="/yardim" class="ptlb-header__help-link" @click="activePopover = null">
              <AppIcon name="headset" :size="18" />
              <span class="ptlb-header__util-text">Yardım</span>
            </NuxtLink>

            <div v-show="activePopover === 'help'" class="ptlb-header-dropdown">
              <div class="ptlb-header-dropdown__card">
                <div class="ptlb-header-dropdown__caret" aria-hidden="true" />
                <div class="ptlb-help-pop__top">
                  <h6 class="ptlb-help-pop__title">Yardıma mı ihtiyacınız var?</h6>
                  <NuxtLink
                    to="/iletisim"
                    class="ptlb-header-dropdown__cta"
                    @click="activePopover = null"
                  >
                    <AppIcon name="headset" :size="17" />
                    <span>Destek Talebi Oluştur</span>
                  </NuxtLink>
                </div>

                <ul class="ptlb-help-pop__list">
                  <li>
                    <NuxtLink to="/yardim" class="ptlb-help-pop__item" @click="activePopover = null">
                      <AppIcon name="question-circle" :size="18" class="ptlb-help-pop__icon" />
                      <span>Sık Sorulan Sorular</span>
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/iletisim" class="ptlb-help-pop__item" @click="activePopover = null">
                      <AppIcon name="info" :size="18" class="ptlb-help-pop__icon" />
                      <span>İletişim</span>
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            class="ptlb-header__dropdown-host"
            :class="{ 'is-open': activePopover === 'cart' }"
            @mouseenter="openPopover('cart')"
            @mouseleave="scheduleClosePopover"
          >
            <button
              type="button"
              class="ptlb-header__cart-pill"
              aria-label="Sepetim çekmecesini aç"
              @click="openMiniCart"
            >
              <span class="ptlb-header__cart-icon">
                <AppIcon name="cart" :size="19" />
                <span v-if="cartStore.totalItems > 0" class="ptlb-header__cart-badge">
                  {{ cartStore.totalItems }}
                </span>
              </span>
              <span class="ptlb-header__cart-label">Sepetim</span>
            </button>

            <div v-show="activePopover === 'cart'" class="ptlb-header-dropdown">
              <div class="ptlb-header-dropdown__card ptlb-cart-pop">
                <div class="ptlb-header-dropdown__caret" aria-hidden="true" />
                <span class="ptlb-cart-pop__label">Sepet Toplamı</span>
                <span class="ptlb-cart-pop__amount">{{ formattedCartTotal }}</span>

                <div class="ptlb-cart-pop__ssl">
                  <AppIcon name="lock" :size="13" />
                  <span>256bit SSL ile %100 Güvenli Ödeme</span>
                </div>

                <NuxtLink
                  to="/sepet"
                  class="ptlb-header-dropdown__cta ptlb-header-dropdown__cta--lg"
                  @click="activePopover = null"
                >
                  Sepete Git
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <MegaMenuNav />
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import AppLogo from '~/components/atoms/AppLogo.vue'
import SearchBar from '~/components/molecules/SearchBar.vue'
import { useCart } from '~/composables/useCart'
import { useDebounce } from '~/composables/useDebounce'
import { useProducts } from '~/composables/useProducts'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useCatalogStore } from '~/stores/catalog'
import { useUiStore } from '~/stores/ui'
import type { Product } from '~/types'
import { normalizeTurkish } from '~/utils/formatters'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const catalogStore = useCatalogStore()
const uiStore = useUiStore()
const { addToCart } = useCart()
const { fetchSearchSuggestions } = useProducts()

const activePopover = ref<'help' | 'cart' | null>(null)
const searchText = ref<string>('')
const debouncedSearch = useDebounce(searchText, 240)
const remoteMatches = ref<Product[]>([])
const remoteFeatured = ref<Product[]>([])
let closeTimer: ReturnType<typeof setTimeout> | null = null

const recommendedItems = computed<Product[]>(() => {
  if (remoteFeatured.value.length) return remoteFeatured.value
  const list = catalogStore.homeData?.sections.selectedForYou || catalogStore.products
  return list.slice(0, 8)
})

const matchedProducts = computed<Product[]>(() => {
  if (remoteMatches.value.length) return remoteMatches.value
  const q = normalizeTurkish(searchText.value.trim())
  if (!q) return []
  return catalogStore.products
    .filter(
      (p) =>
        normalizeTurkish(p.title).includes(q) ||
        normalizeTurkish(p.brand).includes(q) ||
        normalizeTurkish(p.categorySlug).includes(q)
    )
    .slice(0, 6)
})

watch(debouncedSearch, async (q) => {
  const trimmed = q.trim()
  if (!trimmed) {
    remoteMatches.value = []
    return
  }
  const sug = await fetchSearchSuggestions(trimmed).catch(() => null)
  if (sug) remoteMatches.value = sug.matches
})

onMounted(async () => {
  if (!catalogStore.homeData) {
    const sug = await fetchSearchSuggestions('').catch(() => null)
    if (sug?.featuredProducts?.length) {
      remoteFeatured.value = sug.featuredProducts
    }
  }
})

function onSearchSubmit(q: string): void {
  if (q) {
    router.push({ path: '/arama', query: { q } })
  } else {
    router.push('/kedi-mamasi')
  }
}

function onQuickAddToCart(product: Product): void {
  addToCart(product, 1, true)
}

function onLoginClick(): void {
  uiStore.openDrawer('login')
}

function openMiniCart(): void {
  activePopover.value = null
  uiStore.openDrawer('minicart')
}

function openPopover(name: 'help' | 'cart'): void {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  activePopover.value = name
}

function scheduleClosePopover(): void {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    activePopover.value = null
  }, 140)
}

onBeforeUnmount(() => {
  if (closeTimer) clearTimeout(closeTimer)
})

const formattedCartTotal = computed<string>(() => {
  const val = Number(cartStore.subtotal || 0)
  return (
    new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val) + ' TL'
  )
})
</script>

<style scoped>
.ptlb-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background: var(--ptlb-white);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}
.ptlb-header__main {
  padding: 14px 0;
}
.ptlb-header__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.ptlb-header__left-mobile {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.ptlb-header__burger {
  display: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-body-color);
}
.ptlb-header__burger:hover {
  background: #f4f4f4;
}
.ptlb-header__brand {
  flex-shrink: 0;
}
.ptlb-header__search {
  flex: 1;
  display: flex;
  justify-content: center;
}
.ptlb-header__utils {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.ptlb-header__util-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 44px;
  padding: 0 12px;
  border-radius: 100px;
  font-size: var(--ptlb-text-base);
  font-weight: 500;
  color: var(--ptlb-body-color);
  white-space: nowrap;
  transition: background-color var(--ptlb-transition-fast), color var(--ptlb-transition-fast);
}
.ptlb-header__util-link:hover {
  background: #f4f4f4;
  color: var(--ptlb-primary);
}
.ptlb-header__account {
  color: var(--ptlb-primary);
  font-weight: 600;
}
.ptlb-header__dropdown-host {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.ptlb-header__help-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 14px;
  border-radius: 100px;
  font-size: var(--ptlb-text-base);
  font-weight: 500;
  color: var(--ptlb-body-color);
  white-space: nowrap;
  transition: background-color var(--ptlb-transition-fast), color var(--ptlb-transition-fast);
}
.ptlb-header__dropdown-host.is-open .ptlb-header__help-link,
.ptlb-header__help-link:hover {
  background: #f4f4f4;
  color: var(--ptlb-primary);
}
.ptlb-header__cart-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 15px;
  background: #f4f4f4;
  border-radius: 100px;
  font-size: var(--ptlb-text-base);
  font-weight: 500;
  color: var(--ptlb-body-color);
  white-space: nowrap;
  transition: background-color var(--ptlb-transition-fast), color var(--ptlb-transition-fast);
}
.ptlb-header__dropdown-host.is-open .ptlb-header__cart-pill,
.ptlb-header__cart-pill:hover {
  color: var(--ptlb-primary);
}
.ptlb-header__cart-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.ptlb-header__cart-badge {
  position: absolute;
  top: -8px;
  right: -6px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 16px;
  background: #e32125;
  color: #ffffff;
  border: 1px solid #f4f4f4;
  font-size: 11px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
.ptlb-header-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  width: 300px;
  padding-top: 12px;
  z-index: 60;
}
.ptlb-header-dropdown__card {
  position: relative;
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 5px;
  box-shadow: 0 4px 12px rgba(26, 26, 26, 0.24);
}
.ptlb-header-dropdown__caret {
  position: absolute;
  top: -8px;
  right: 26px;
  width: 14px;
  height: 14px;
  background: #ffffff;
  border-left: 1px solid #e8e8e8;
  border-top: 1px solid #e8e8e8;
  transform: rotate(45deg);
}
.ptlb-header-dropdown__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  border-radius: 5px;
  background: var(--ptlb-primary);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  transition: background-color var(--ptlb-transition-fast);
}
.ptlb-header-dropdown__cta:hover {
  background: var(--ptlb-primary-hover);
  color: #ffffff;
}
.ptlb-header-dropdown__cta--lg {
  height: 44px;
  margin-top: 4px;
}
.ptlb-help-pop__top {
  padding: 16px;
  border-bottom: 1px solid #e8e8e8;
}
.ptlb-help-pop__title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 12px;
}
.ptlb-help-pop__list {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ptlb-help-pop__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 8px;
  border-radius: 5px;
  font-size: 14px;
  color: var(--ptlb-body-color);
  transition: background-color var(--ptlb-transition-fast);
}
.ptlb-help-pop__item:hover {
  background: #f7f7f7;
  color: var(--ptlb-body-color);
}
.ptlb-help-pop__icon {
  color: #616161;
  flex-shrink: 0;
}
.ptlb-cart-pop {
  padding: 18px 16px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.ptlb-cart-pop__label {
  font-size: 13px;
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-cart-pop__amount {
  margin-top: 2px;
  font-size: 24px;
  font-weight: 700;
  color: #0b6029;
  line-height: 1.25;
}
.ptlb-cart-pop__ssl {
  margin: 12px 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11.5px;
  color: #616161;
}
@media (max-width: 960px) {
  .ptlb-header__burger {
    display: inline-flex;
  }
  .ptlb-header__row {
    flex-wrap: wrap;
    gap: 12px;
  }
  .ptlb-header__search {
    order: 3;
    flex-basis: 100%;
  }
  .ptlb-header__util-text {
    display: none;
  }
  .ptlb-header-dropdown {
    display: none;
  }
}
</style>
