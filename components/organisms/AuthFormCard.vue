<script setup lang="ts">
import { reactive, ref } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import AppCheckbox from '~/components/atoms/AppCheckbox.vue';
import FormField from '~/components/molecules/FormField.vue';
import { useAuth } from '~/composables/useAuth';
import { useFormValidation } from '~/composables/useFormValidation';
import { useUiStore } from '~/stores/ui';

interface Props {
  mode: 'login' | 'register' | 'reset';
  redirectTo?: string;
}

const props = withDefaults(defineProps<Props>(), {
  redirectTo: '/hesabim',
});

const emit = defineEmits<{
  success: [];
}>();

const auth = useAuth();
const ui = useUiStore();
const router = useRouter();

const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
});
const kvkkAccepted = ref(true);
const resetSent = ref(false);

const { errors, validateAll, rules } = useFormValidation(form);

async function onSubmit(): Promise<void> {
  if (props.mode === 'reset') {
    const res = validateAll(form, {
      email: [rules.required('E-posta adresi'), rules.email()],
    });
    if (!res.valid) return;
    await auth.resetPassword(form.email);
    if (!auth.error.value) {
      resetSent.value = true;
      ui.notify('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.', 'success');
    } else {
      ui.notify(auth.error.value, 'error');
    }
    return;
  }

  if (props.mode === 'login') {
    const res = validateAll(form, {
      email: [rules.required('E-posta'), rules.email()],
      password: [rules.required('Şifre'), rules.minLength(6, 'Şifre')],
    });
    if (!res.valid) return;

    const ok = await auth.login({ email: form.email, password: form.password });
    if (ok) {
      ui.notify('Hoş geldiniz! Giriş yapıldı.', 'success');
      emit('success');
      await router.push(props.redirectTo);
    } else if (auth.error.value) {
      ui.notify(auth.error.value, 'error');
    }
    return;
  }

  const res = validateAll(form, {
    name: [rules.required('Ad Soyad'), rules.minLength(3, 'Ad Soyad')],
    email: [rules.required('E-posta'), rules.email()],
    phone: [rules.required('Telefon'), rules.phoneTr()],
    password: [rules.required('Şifre'), rules.minLength(6, 'Şifre')],
  });
  if (!res.valid) return;
  if (!kvkkAccepted.value) {
    ui.notify('Lütfen aydınlatma metnini onaylayın.', 'error');
    return;
  }

  const nameParts = form.name.trim().split(/\s+/);
  const firstName = nameParts[0] || form.name.trim();
  const lastName = nameParts.slice(1).join(' ') || '-';

  const ok = await auth.register({
    firstName,
    lastName,
    email: form.email,
    phone: form.phone,
    password: form.password,
  });
  if (ok) {
    ui.notify('Üyeliğiniz başarıyla oluşturuldu!', 'success');
    emit('success');
    await router.push(props.redirectTo);
  } else if (auth.error.value) {
    ui.notify(auth.error.value, 'error');
  }
}

async function handleGoogleLogin(): Promise<void> {
  const ok = await auth.loginWithGoogle();
  if (ok) {
    ui.notify('Google hesabınızla giriş yapıldı.', 'success');
    emit('success');
    await router.push(props.redirectTo);
  } else if (auth.error.value) {
    ui.notify(auth.error.value, 'error');
  }
}
</script>

<template>
  <div class="ptlb-auth-card">
    <h1 class="ptlb-auth-title">
      {{ mode === 'login' ? 'Üye Girişi' : mode === 'register' ? 'Üye Ol' : 'Şifremi Unuttum' }}
    </h1>
    <p class="ptlb-auth-sub">
      {{
        mode === 'login'
          ? 'Siparişlerinizi takip etmek ve Para Puan avantajlarından yararlanmak için giriş yapın.'
          : mode === 'register'
            ? 'Petlebi ailesine katılın, patili dostlarınız için özel fırsatları yakalayın.'
            : 'Kayıtlı e-posta adresinizi girin, şifre sıfırlama bağlantısı gönderelim.'
      }}
    </p>

    <div v-if="auth.error.value" class="ptlb-auth-alert">{{ auth.error.value }}</div>
    <div v-if="resetSent" class="ptlb-auth-success">
      Şifre sıfırlama bağlantısı <strong>{{ form.email }}</strong> adresine gönderildi.
    </div>

    <form class="ptlb-auth-form" @submit.prevent="onSubmit">
      <FormField v-if="mode === 'register'" label="Ad Soyad" required :error="errors.name">
        <AppInput v-model="form.name" placeholder="Örn: Ayşe Yılmaz" :invalid="Boolean(errors.name)" />
      </FormField>

      <FormField label="E-posta Adresi" required :error="errors.email">
        <AppInput v-model="form.email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(errors.email)" />
      </FormField>

      <FormField v-if="mode === 'register'" label="Cep Telefonu" required :error="errors.phone">
        <AppInput v-model="form.phone" type="tel" placeholder="05XX XXX XX XX" :invalid="Boolean(errors.phone)" />
      </FormField>

      <FormField v-if="mode !== 'reset'" label="Şifre" required :error="errors.password">
        <AppInput v-model="form.password" type="password" placeholder="En az 6 karakter" :invalid="Boolean(errors.password)" />
      </FormField>

      <div v-if="mode === 'register'" class="ptlb-kvkk-row">
        <AppCheckbox v-model="kvkkAccepted" label="Üyelik sözleşmesini ve KVKK aydınlatma metnini onaylıyorum." />
      </div>

      <div v-if="mode === 'login'" class="ptlb-forgot-row">
        <NuxtLink to="/sifremi-unuttum" class="ptlb-forgot-link">Şifremi Unuttum</NuxtLink>
      </div>

      <AppButton type="submit" variant="primary" size="lg" block :loading="auth.loading.value">
        {{ mode === 'login' ? 'Giriş Yap' : mode === 'register' ? 'Üyeliği Tamamla' : 'Bağlantı Gönder' }}
      </AppButton>
    </form>

    <template v-if="mode !== 'reset'">
      <div class="ptlb-auth-divider"><span>veya</span></div>
      <AppButton variant="outline" size="md" block @click="handleGoogleLogin">
        Google ile Devam Et
      </AppButton>
    </template>

    <div class="ptlb-auth-footer">
      <template v-if="mode === 'login'">
        Henüz üye değil misiniz? <NuxtLink to="/uye-ol">Hemen Üye Ol</NuxtLink>
      </template>
      <template v-else-if="mode === 'register'">
        Zaten hesabınız var mı? <NuxtLink to="/giris">Giriş Yap</NuxtLink>
      </template>
      <template v-else>
        Giriş ekranına dönmek için <NuxtLink to="/giris">tıklayın</NuxtLink>
      </template>
    </div>
  </div>
</template>

<style scoped>
.ptlb-auth-card {
  width: 100%;
  max-width: 440px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
}

.ptlb-auth-title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
}

.ptlb-auth-sub {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.5;
}

.ptlb-auth-alert {
  background: #fff1f2;
  border: 1px solid #fecdd3;
  color: #be123c;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.ptlb-auth-success {
  background: #eef8f1;
  border: 1px solid #ccead6;
  color: #0d6e4e;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.ptlb-auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-forgot-row {
  display: flex;
  justify-content: flex-end;
}

.ptlb-forgot-link {
  font-size: 12.5px;
  color: var(--color-primary);
  font-weight: 600;
}

.ptlb-auth-divider {
  position: relative;
  text-align: center;
  margin: 18px 0 14px;
}

.ptlb-auth-divider::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: var(--color-border);
}

.ptlb-auth-divider span {
  position: relative;
  background: var(--color-white);
  padding: 0 10px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.ptlb-auth-footer {
  margin-top: 18px;
  text-align: center;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-auth-footer a {
  color: var(--color-primary);
  font-weight: 700;
}
</style>
