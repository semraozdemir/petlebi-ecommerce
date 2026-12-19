<script setup lang="ts">
import SiteHeader from '~/components/organisms/SiteHeader.vue';
import SiteFooter from '~/components/organisms/SiteFooter.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-listing">
    <SiteHeader />
    <main class="ptlb-listing-main">
      <slot />
    </main>
    <SiteFooter />
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-listing {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.ptlb-listing-main {
  flex: 1;
  padding-top: 8px;
}
</style>
