<script setup lang="ts">
import type { NuxtError } from '#app';
import AppButton from '~/components/atoms/AppButton.vue';
import SiteHeader from '~/components/organisms/SiteHeader.vue';
import SiteFooter from '~/components/organisms/SiteFooter.vue';

interface Props {
  error: NuxtError;
}

const props = defineProps<Props>();

useSeoMeta({
  title: 'Sayfa Bulunamadı | Petlebi.com',
});

const is404 = computed(() => props.error?.statusCode === 404);

function goHome(): void {
  clearError({ redirect: '/' });
}
</script>

<template>
  <div class="ptlb-err-shell">
    <SiteHeader />
    <main class="ptlb-err-main">
      <div class="ptlb-container">
        <div class="ptlb-err-card">
          <div class="ptlb-err-code">{{ error?.statusCode || 500 }}</div>
          <h1>{{ is404 ? 'Aradığınız Sayfa Bulunamadı' : 'Beklenmeyen Bir Hata Oluştu' }}</h1>
          <p>
            {{
              is404
                ? 'Ulaşmaya çalıştığınız sayfa taşınmış, silinmiş veya hatalı yazılmış olabilir.'
                : error?.message || 'Lütfen ana sayfaya dönerek tekrar deneyin.'
            }}
          </p>
          <div class="ptlb-err-actions">
            <AppButton variant="primary" size="lg" @click="goHome">Ana Sayfaya Dön</AppButton>
            <NuxtLink to="/kedi-mamasi">
              <AppButton variant="outline" size="lg">Kedi Mamalarını Keşfet</AppButton>
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.ptlb-err-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-soft);
}

.ptlb-err-main {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 40px 0;
}

.ptlb-err-card {
  max-width: 560px;
  margin: 0 auto;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 36px 28px;
  text-align: center;
}

.ptlb-err-code {
  font-size: 56px;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1;
  margin-bottom: 10px;
}

.ptlb-err-card h1 {
  margin: 0 0 10px;
  font-size: 22px;
}

.ptlb-err-card p {
  margin: 0 0 22px;
  font-size: 14px;
  color: var(--color-text-muted);
}

.ptlb-err-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
