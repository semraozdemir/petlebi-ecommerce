<script setup lang="ts">
import SiteHeader from '~/components/organisms/SiteHeader.vue';
import SiteFooter from '~/components/organisms/SiteFooter.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-account">
    <SiteHeader />
    <main class="ptlb-account-main">
      <div class="ptlb-container">
        <slot />
      </div>
    </main>
    <SiteFooter />
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-account {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-soft);
}

.ptlb-account-main {
  flex: 1;
  padding: 24px 0 44px;
}
</style>
