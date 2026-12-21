<script setup lang="ts">
import { reactive, ref } from 'vue';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import FormField from '~/components/molecules/FormField.vue';
import { useFormValidation } from '~/composables/useFormValidation';
import { useUiStore } from '~/stores/ui';

useSeoMeta({
  title: 'İletişim | Petlebi.com',
  description: 'Petlebi.com müşteri hizmetleri telefon, e-posta, merkez ofis adresi ve destek formu.',
  ogTitle: 'İletişim | Petlebi.com',
  ogDescription: 'Petlebi.com müşteri hizmetleri ve iletişim formu.',
  ogType: 'website',
});

const ui = useUiStore();
const sent = ref(false);

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const { errors, validateAll, rules } = useFormValidation(form);

function submitContact(): void {
  const res = validateAll(form, {
    name: [rules.required('Ad Soyad')],
    email: [rules.required('E-posta'), rules.email()],
    subject: [rules.required('Konu başlığı')],
    message: [rules.required('Mesaj'), rules.minLength(12, 'Mesajınız')],
  });
  if (!res.valid) return;
  sent.value = true;
  ui.notify('Mesajınız müşteri temsilcilerimize iletildi.', 'success');
  form.name = '';
  form.email = '';
  form.subject = '';
  form.message = '';
}
</script>

<template>
  <div class="ptlb-container ptlb-contact-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'İletişim' }]" />

    <div class="ptlb-contact-grid">
      <div class="ptlb-contact-info">
        <h1>Bize Ulaşın</h1>
        <p>Siparişleriniz, ürün önerileri veya iş birlikleri için bizimle iletişime geçebilirsiniz.</p>

        <div class="ptlb-ci-block">
          <strong>Müşteri Hizmetleri</strong>
          <span>0850 000 00 00 (Pazartesi - Cumartesi 09:00 - 18:00) — Demo Hattı</span>
        </div>
        <div class="ptlb-ci-block">
          <strong>E-posta</strong>
          <span>destek@petlebi.example.com</span>
        </div>
        <div class="ptlb-ci-block">
          <strong>Genel Merkez &amp; Lojistik</strong>
          <span>Teknokent Mah. Kampüs Cad. No: 10 Nilüfer / Bursa (Eğitim Amaçlı Demo Adresi)</span>
        </div>
      </div>

      <div class="ptlb-contact-form-card">
        <h2>İletişim Formu</h2>
        <div v-if="sent" class="ptlb-cf-ok">
          Teşekkürler! Talebiniz kayıt altına alındı, en kısa sürede size dönüş yapacağız.
        </div>
        <form class="ptlb-cf-form" @submit.prevent="submitContact">
          <FormField label="Ad Soyad" required :error="errors.name">
            <AppInput v-model="form.name" placeholder="Adınız Soyadınız" :invalid="Boolean(errors.name)" />
          </FormField>
          <FormField label="E-posta" required :error="errors.email">
            <AppInput v-model="form.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(errors.email)" />
          </FormField>
          <FormField label="Konu" required :error="errors.subject">
            <AppInput v-model="form.subject" placeholder="Sipariş / Ürün / Öneri" :invalid="Boolean(errors.subject)" />
          </FormField>
          <FormField label="Mesajınız" required :error="errors.message">
            <textarea v-model="form.message" rows="4" class="ptlb-cf-textarea" placeholder="Mesajınızı yazın..." />
          </FormField>
          <AppButton type="submit" variant="primary" size="lg">Mesajı Gönder</AppButton>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-contact-page {
  padding: 14px 0 48px;
}

.ptlb-contact-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 24px;
  align-items: start;
}

.ptlb-contact-info,
.ptlb-contact-form-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.ptlb-contact-info h1 {
  margin: 0 0 8px;
  font-size: 22px;
}

.ptlb-contact-info p {
  color: var(--color-text-muted);
  font-size: 14px;
  margin-bottom: 18px;
}

.ptlb-ci-block {
  padding: 12px 0;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13.5px;
}

.ptlb-contact-form-card h2 {
  margin: 0 0 16px;
  font-size: 18px;
}

.ptlb-cf-ok {
  background: #eef8f1;
  border: 1px solid #ccead6;
  color: #0d6e4e;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.ptlb-cf-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-cf-textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 10px;
  font-family: inherit;
  font-size: 13px;
}

@media (max-width: 820px) {
  .ptlb-contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
