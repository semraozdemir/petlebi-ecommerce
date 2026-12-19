<template>
  <header class="ptlb-min-header" :class="{ 'ptlb-min-header--centered': centered }">
    <div class="ptlb-container ptlb-min-header__inner">
      <AppLogo :width="136" />

      <div v-if="!centered" class="ptlb-min-header__ssl">
        <span class="ptlb-min-header__lock">
          <AppIcon name="lock" :size="16" />
        </span>
        <div>
          <strong>Güvenli Ödeme</strong>
          <span>Bu sayfa 256bit SSL ile şifrelenmiştir.</span>
        </div>
      </div>

      <NuxtLink v-if="!centered" to="/yardim" class="ptlb-min-header__help">
        <AppIcon name="headset" :size="18" />
        <span>Yardım</span>
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import AppLogo from '~/components/atoms/AppLogo.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'

withDefaults(
  defineProps<{
    centered?: boolean
  }>(),
  {
    centered: false
  }
)
</script>

<style scoped>
.ptlb-min-header {
  background: var(--ptlb-white);
  border-bottom: 1px solid var(--ptlb-soft-gray-3);
  padding: 18px 0;
}
.ptlb-min-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.ptlb-min-header--centered .ptlb-min-header__inner {
  justify-content: center;
}
.ptlb-min-header__ssl {
  display: flex;
  align-items: center;
  gap: 10px;
}
.ptlb-min-header__lock {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--ptlb-green-soft);
  color: var(--ptlb-price);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ptlb-min-header__ssl strong {
  display: block;
  font-size: var(--ptlb-text-md);
  color: var(--ptlb-price);
}
.ptlb-min-header__ssl span {
  font-size: var(--ptlb-text-xs);
  color: var(--ptlb-muted);
}
.ptlb-min-header__help {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--ptlb-text-base);
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-min-header__help:hover {
  color: var(--ptlb-primary);
}
@media (max-width: 640px) {
  .ptlb-min-header__ssl span {
    display: none;
  }
}
</style>
