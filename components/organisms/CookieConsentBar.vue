<template>
  <transition name="fade">
    <div v-if="uiStore.showCookieBar" class="ptlb-cookie" role="region" aria-label="Çerez bildirimi">
      <div class="ptlb-container ptlb-cookie__inner">
        <p class="ptlb-cookie__text">
          Size daha iyi bir alışveriş deneyimi sunabilmek için sitemizde çerezler kullanılmaktadır.
          Detaylı bilgi için <NuxtLink to="/gizlilik-politikasi">Gizlilik ve Çerez Politikamızı</NuxtLink> inceleyebilirsiniz.
        </p>
        <AppButton variant="primary" size="sm" @click="uiStore.dismissCookieBar">
          Tamam
        </AppButton>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import AppButton from '~/components/atoms/AppButton.vue'
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
</script>

<style scoped>
.ptlb-cookie {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: var(--z-cookie);
  background: rgba(26, 26, 26, 0.96);
  color: var(--ptlb-white);
  padding: 12px 0;
}
.ptlb-cookie__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.ptlb-cookie__text {
  font-size: var(--ptlb-text-sm);
  color: #e6e6e6;
}
.ptlb-cookie__text a {
  color: var(--ptlb-white);
  text-decoration: underline;
}
@media (max-width: 640px) {
  .ptlb-cookie__inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
