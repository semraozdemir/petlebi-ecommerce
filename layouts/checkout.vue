<script setup lang="ts">
import MinimalHeader from '~/components/organisms/MinimalHeader.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-checkout">
    <MinimalHeader :centered="false" />
    <div class="ptlb-checkout-steps-bar">
      <div class="ptlb-container">
        <slot name="steps" />
      </div>
    </div>
    <main class="ptlb-checkout-main">
      <div class="ptlb-container">
        <slot />
      </div>
    </main>
    <footer class="ptlb-checkout-foot">
      <div class="ptlb-container ptlb-checkout-foot-inner">
        <span>256-Bit SSL Güvenli Ödeme Altyapısı</span>
        <NuxtLink to="/sepet">Sepete Geri Dön</NuxtLink>
      </div>
    </footer>
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-checkout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-soft);
}

.ptlb-checkout-steps-bar {
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
}

.ptlb-checkout-main {
  flex: 1;
  padding: 24px 0 40px;
}

.ptlb-checkout-foot {
  border-top: 1px solid var(--color-border);
  background: var(--color-white);
  padding: 14px 0;
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.ptlb-checkout-foot-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
