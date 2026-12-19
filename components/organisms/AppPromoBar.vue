<template>
  <div v-if="uiStore.showAppBanner" class="ptlb-app-bar">
    <div class="ptlb-container ptlb-app-bar__inner">
      <div class="ptlb-app-bar__left">
        <div class="ptlb-app-bar__phone" aria-hidden="true">
          <div class="ptlb-app-bar__phone-screen">
            <span class="ptlb-app-bar__phone-dot" />
            <span class="ptlb-app-bar__phone-logo">petlebi</span>
          </div>
        </div>
        <div class="ptlb-app-bar__copy">
          <strong class="ptlb-app-bar__title">Alışverişin En Pratik Hali</strong>
          <p class="ptlb-app-bar__sub">
            Ürün keşfetmek, sipariş vermek mobil uygulamayla çok pratik ve daha hızlı.
          </p>
        </div>
      </div>

      <div class="ptlb-app-bar__actions">
        <NuxtLink to="/kampanyalar?tab=uygulama" class="ptlb-store-btn">
          <img :src="FOOTER_ASSETS.googlePlay" alt="Google Play" width="20" height="20" />
          <span class="ptlb-store-btn__text">
            <strong>Google Play'den</strong>
            <small>İNDİREBİLİRSİNİZ</small>
          </span>
        </NuxtLink>
        <NuxtLink to="/kampanyalar?tab=uygulama" class="ptlb-store-btn">
          <img :src="FOOTER_ASSETS.appStore" alt="App Store" width="20" height="20" />
          <span class="ptlb-store-btn__text">
            <strong>App Store'dan</strong>
            <small>İNDİREBİLİRSİNİZ</small>
          </span>
        </NuxtLink>
        <button
          type="button"
          class="ptlb-app-bar__close"
          aria-label="Uygulama bandını kapat"
          @click="uiStore.dismissAppBanner"
        >
          <AppIcon name="close" :size="18" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'
import { useUiStore } from '~/stores/ui'
import { FOOTER_ASSETS } from '~/utils/navAndFooter'

const uiStore = useUiStore()
</script>

<style scoped>
.ptlb-app-bar {
  background: var(--ptlb-light-gray);
  border-bottom: 1px solid var(--ptlb-soft-gray-2);
  padding: 8px 0;
}
.ptlb-app-bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.ptlb-app-bar__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.ptlb-app-bar__phone {
  width: 34px;
  height: 46px;
  border-radius: 7px;
  background: #1a1a1a;
  padding: 3px;
  flex-shrink: 0;
  display: flex;
}
.ptlb-app-bar__phone-screen {
  flex: 1;
  background: var(--ptlb-white);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}
.ptlb-app-bar__phone-dot {
  width: 10px;
  height: 2px;
  border-radius: 2px;
  background: #cccccc;
}
.ptlb-app-bar__phone-logo {
  font-size: 7px;
  font-weight: 800;
  color: var(--ptlb-primary);
}
.ptlb-app-bar__title {
  display: block;
  font-size: var(--ptlb-text-md);
  font-weight: 700;
  color: var(--ptlb-primary);
  line-height: 1.25;
}
.ptlb-app-bar__sub {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-dark-gray);
  line-height: 1.3;
}
.ptlb-app-bar__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.ptlb-store-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: var(--ptlb-radius-md);
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-store-btn:hover {
  border-color: var(--ptlb-primary);
  box-shadow: var(--ptlb-shadow-sm);
}
.ptlb-store-btn__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.ptlb-store-btn__text strong {
  font-size: 11px;
  font-weight: 700;
  color: var(--ptlb-body-color);
}
.ptlb-store-btn__text small {
  font-size: 9px;
  color: var(--ptlb-muted);
}
.ptlb-app-bar__close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ptlb-dark-gray);
}
.ptlb-app-bar__close:hover {
  background: var(--ptlb-soft-gray-2);
}
@media (max-width: 900px) {
  .ptlb-store-btn {
    display: none;
  }
}
</style>
