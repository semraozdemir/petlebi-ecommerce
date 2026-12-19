<script setup lang="ts">
import SiteHeader from '~/components/organisms/SiteHeader.vue';
import SiteFooter from '~/components/organisms/SiteFooter.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-default">
    <SiteHeader />
    <main class="ptlb-layout-main">
      <slot />
    </main>
    <SiteFooter />
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.ptlb-layout-main {
  flex: 1;
}
</style>
