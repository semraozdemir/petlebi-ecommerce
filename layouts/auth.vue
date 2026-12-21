<script setup lang="ts">
import AppLogo from '~/components/atoms/AppLogo.vue';
import SiteFooter from '~/components/organisms/SiteFooter.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-auth">
    <main class="ptlb-auth-main">
      <div class="ptlb-auth-brand">
        <AppLogo :width="154" />
      </div>
      <slot />
    </main>
    <SiteFooter />
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--ptlb-white);
}

.ptlb-auth-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 16px 56px;
}

.ptlb-auth-brand {
  margin-bottom: 20px;
}
</style>
