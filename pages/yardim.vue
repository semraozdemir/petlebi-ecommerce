<script setup lang="ts">
import { ref } from 'vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppButton from '~/components/atoms/AppButton.vue';

useSeoMeta({
  title: 'Yardım & Sıkça Sorulan Sorular | Petlebi.com',
  description: 'Sipariş, kargo, ödeme, Para Puan ve iade süreçleri hakkında sıkça sorulan sorular.',
  ogTitle: 'Yardım & Sıkça Sorulan Sorular | Petlebi.com',
  ogDescription: 'Sipariş, kargo, ödeme, Para Puan ve iade süreçleri hakkında sıkça sorulan sorular.',
  ogType: 'website',
});

const faqs = [
  {
    q: 'Siparişim ne zaman kargoya verilir?',
    a: 'Hafta içi saat 16:00’ya kadar onaylanan tüm siparişleriniz aynı iş günü içerisinde anlaşmalı kargo firmasına teslim edilir.',
  },
  {
    q: 'Ürünler orijinal mi ve yetkili satıcı mısınız?',
    a: 'Evet. Petlebi.com satışa sunduğu tüm markaların yetkili satıcısıdır ve ürünleri doğrudan resmi Türkiye distribütörlerinden temin eder.',
  },
  {
    q: 'Ücretsiz kargo alt limiti nedir?',
    a: '999 TL ve üzeri tüm siparişlerinizde kargo ücretsizdir. 999 TL altı siparişlerde sabit kargo ücreti uygulanır.',
  },
  {
    q: 'Para Puan nasıl kazanılır ve nasıl kullanılır?',
    a: 'Üye girişi yaparak verdiğiniz her siparişin ardından tutar üzerinden Para Puan kazanırsınız ve sonraki siparişlerinizde indirim olarak kullanabilirsiniz.',
  },
  {
    q: 'Aldığım ürünü nasıl iade edebilirim?',
    a: 'Teslim tarihinden itibaren 14 gün içerisinde ambalajı açılmamış ürünleri Hesabım > Siparişlerim ekranından ücretsiz iade kodu alarak gönderebilirsiniz.',
  },
];

const openIdx = ref<number | null>(0);
</script>

<template>
  <div class="ptlb-container ptlb-help-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Yardım & SSS' }]" />

    <div class="ptlb-help-card">
      <h1>Yardım ve Sıkça Sorulan Sorular</h1>
      <p class="ptlb-help-sub">
        Siparişleriniz, teslimat süreçlerimiz ve iade koşullarımız hakkında merak ettiklerinizi aşağıda bulabilirsiniz.
      </p>

      <div class="ptlb-faq-list">
        <div v-for="(item, idx) in faqs" :key="item.q" class="ptlb-faq-row">
          <button type="button" class="ptlb-faq-q" @click="openIdx = openIdx === idx ? null : idx">
            <span>{{ item.q }}</span>
            <AppIcon :name="openIdx === idx ? 'chevron-up' : 'chevron-down'" :size="16" />
          </button>
          <div v-if="openIdx === idx" class="ptlb-faq-a">{{ item.a }}</div>
        </div>
      </div>

      <div class="ptlb-help-cta">
        <div>
          <strong>Aradığınız yanıtı bulamadınız mı?</strong>
          <p>Müşteri destek ekibimize doğrudan ulaşabilirsiniz.</p>
        </div>
        <NuxtLink to="/iletisim">
          <AppButton variant="primary">İletişime Geç</AppButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-help-page {
  padding: 14px 0 48px;
}

.ptlb-help-card {
  margin-top: 14px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 28px;
}

.ptlb-help-card h1 {
  margin: 0 0 6px;
  font-size: 24px;
}

.ptlb-help-sub {
  margin: 0 0 20px;
  color: var(--color-text-muted);
  font-size: 14px;
}

.ptlb-faq-list {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  overflow: hidden;
}

.ptlb-faq-row + .ptlb-faq-row {
  border-top: 1px solid var(--color-border);
}

.ptlb-faq-q {
  width: 100%;
  border: none;
  background: var(--color-white);
  padding: 15px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.ptlb-faq-a {
  padding: 0 18px 16px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.ptlb-help-cta {
  margin-top: 24px;
  background: var(--color-bg-soft);
  border-radius: 10px;
  padding: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.ptlb-help-cta p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
