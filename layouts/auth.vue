<script setup lang="ts">
import MinimalHeader from '~/components/organisms/MinimalHeader.vue';
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue';
</script>

<template>
  <div class="ptlb-layout-auth">
    <MinimalHeader :centered="true" />
    <main class="ptlb-auth-main">
      <slot />
    </main>
    <footer class="ptlb-auth-legal">
      <div class="ptlb-container ptlb-auth-legal-inner">
        <span>© {{ new Date().getFullYear() }} Petlebi.com — Tüm Hakları Saklıdır.</span>
        <div class="ptlb-auth-links">
          <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
          <NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink>
          <NuxtLink to="/yardim">Yardım</NuxtLink>
        </div>
      </div>
    </footer>
    <GlobalOverlays />
  </div>
</template>

<style scoped>
.ptlb-layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-soft);
}

.ptlb-auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 36px 16px;
}

.ptlb-auth-legal {
  border-top: 1px solid var(--color-border);
  background: var(--color-white);
  padding: 14px 0;
  font-size: 12px;
  color: var(--color-text-muted);
}

.ptlb-auth-legal-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.ptlb-auth-links {
  display: flex;
  gap: 16px;
}

.ptlb-auth-links a {
  color: var(--color-text-muted);
  text-decoration: none;
}
</style>
