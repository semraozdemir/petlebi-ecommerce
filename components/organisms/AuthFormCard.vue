<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import AppCheckbox from '~/components/atoms/AppCheckbox.vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import FormField from '~/components/molecules/FormField.vue';
import { useAuth } from '~/composables/useAuth';
import { useFormValidation } from '~/composables/useFormValidation';
import { useUiStore } from '~/stores/ui';

interface Props {
  mode: 'login' | 'register' | 'reset';
  redirectTo?: string;
  allowTabSwitch?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  redirectTo: '/hesabim',
  allowTabSwitch: true,
});

const emit = defineEmits<{
  success: [];
}>();

const auth = useAuth();
const ui = useUiStore();
const router = useRouter();

const currentMode = ref<'login' | 'register' | 'reset'>(props.mode);

watch(
  () => props.mode,
  (val) => {
    currentMode.value = val;
  },
);

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  passwordConfirm: '',
});

const kvkkAccepted = ref(false);
const promoAccepted = ref(false);
const resetSent = ref(false);
const activeAgreement = ref<'membership' | 'kvkk' | null>(null);

function openAgreement(kind: 'membership' | 'kvkk'): void {
  activeAgreement.value = kind;
}

const { errors, clearErrors, validateAll, rules } = useFormValidation(form);

function switchTab(target: 'login' | 'register'): void {
  clearErrors();
  auth.error.value = null;
  currentMode.value = target;
  if (props.allowTabSwitch) {
    const targetPath = target === 'login' ? '/giris' : '/uye-ol';
    if (router.currentRoute.value.path !== targetPath) {
      router.push(targetPath);
    }
  }
}

async function onSubmit(): Promise<void> {
  if (currentMode.value === 'reset') {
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

  if (currentMode.value === 'login') {
    const res = validateAll(form, {
      email: [rules.required('E-posta Adresi'), rules.email()],
      password: [rules.required('Şifre'), rules.minLength(6, 'Şifre')],
    });
    if (!res.valid) return;

    const ok = await auth.login({ email: form.email.trim(), password: form.password });
    if (ok) {
      emit('success');
      await router.push(props.redirectTo);
    }
    return;
  }

  const res = validateAll(form, {
    firstName: [rules.required('Ad'), rules.minLength(2, 'Ad')],
    lastName: [rules.required('Soyad'), rules.minLength(2, 'Soyad')],
    email: [rules.required('E-posta Adresi'), rules.email()],
    phone: [rules.required('Cep Telefonu'), rules.phoneTr()],
    password: [rules.required('Şifre'), rules.minLength(6, 'Şifre')],
    passwordConfirm: [
      rules.required('Şifre (tekrar)'),
      (val: string) => (val === form.password ? true : 'Şifreler birbiriyle eşleşmiyor.'),
    ],
  });
  if (!res.valid) return;

  if (!kvkkAccepted.value) {
    ui.notify('Lütfen Üyelik Sözleşmesi ve KVKK onay kutusunu işaretleyin.', 'error');
    return;
  }

  const ok = await auth.register({
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    password: form.password,
  });
  if (ok) {
    emit('success');
    await router.push(props.redirectTo);
  }
}

async function handleGoogleLogin(): Promise<void> {
  const ok = await auth.loginWithGoogle();
  if (ok) {
    emit('success');
    await router.push(props.redirectTo);
  }
}
</script>

<template>
  <div class="ptlb-auth-card">
    <div v-if="currentMode !== 'reset'" class="ptlb-auth-tabs" role="tablist">
      <button
        type="button"
        role="tab"
        :aria-selected="currentMode === 'login'"
        class="ptlb-auth-tab"
        :class="{ 'is-active': currentMode === 'login' }"
        @click="switchTab('login')"
      >
        Giriş Yap
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="currentMode === 'register'"
        class="ptlb-auth-tab"
        :class="{ 'is-active': currentMode === 'register' }"
        @click="switchTab('register')"
      >
        Üye Ol
      </button>
    </div>

    <div v-else class="ptlb-reset-head">
      <h1 class="ptlb-auth-title">Şifremi Unuttum</h1>
      <p class="ptlb-auth-sub">
        Kayıtlı e-posta adresinizi girin, şifre sıfırlama bağlantısı gönderelim.
      </p>
    </div>

    <div class="ptlb-auth-body">
      <div v-if="auth.error.value" class="ptlb-auth-alert">{{ auth.error.value }}</div>
      <div v-if="resetSent" class="ptlb-auth-success">
        Şifre sıfırlama bağlantısı <strong>{{ form.email }}</strong> adresine gönderildi.
      </div>

      <form class="ptlb-auth-form" novalidate @submit.prevent="onSubmit">
        <div v-if="currentMode === 'register'" class="ptlb-name-row">
          <FormField :error="errors.firstName">
            <AppInput
              v-model="form.firstName"
              placeholder="Ad"
              autocomplete="given-name"
              :invalid="Boolean(errors.firstName)"
            />
          </FormField>
          <FormField :error="errors.lastName">
            <AppInput
              v-model="form.lastName"
              placeholder="Soyad"
              autocomplete="family-name"
              :invalid="Boolean(errors.lastName)"
            />
          </FormField>
        </div>

        <FormField :error="errors.email">
          <AppInput
            v-model="form.email"
            type="email"
            placeholder="E-posta Adresi"
            autocomplete="email"
            :invalid="Boolean(errors.email)"
          />
        </FormField>

        <FormField v-if="currentMode === 'register'" :error="errors.phone">
          <AppInput
            v-model="form.phone"
            type="tel"
            placeholder="Cep Telefonu"
            autocomplete="tel"
            :invalid="Boolean(errors.phone)"
          />
        </FormField>

        <FormField v-if="currentMode !== 'reset'" :error="errors.password">
          <AppInput
            v-model="form.password"
            type="password"
            placeholder="Şifre"
            :autocomplete="currentMode === 'login' ? 'current-password' : 'new-password'"
            :invalid="Boolean(errors.password)"
          />
          <p v-if="currentMode === 'register'" class="ptlb-pwd-hint">
            Şifre en az 6 karakterden oluşmalıdır.
          </p>
        </FormField>

        <FormField v-if="currentMode === 'register'" :error="errors.passwordConfirm">
          <AppInput
            v-model="form.passwordConfirm"
            type="password"
            placeholder="Şifre (tekrar)"
            autocomplete="new-password"
            :invalid="Boolean(errors.passwordConfirm)"
          />
        </FormField>

        <div v-if="currentMode === 'register'" class="ptlb-checks-col">
          <div class="ptlb-agr-row">
            <AppCheckbox v-model="kvkkAccepted" />
            <span class="ptlb-agr-text">
              <button
                type="button"
                class="ptlb-agr-link"
                @click="openAgreement('membership')"
              >
                Üyelik Sözleşmesi'ni
              </button>
              ve
              <button
                type="button"
                class="ptlb-agr-link"
                @click="openAgreement('kvkk')"
              >
                KVKK Sözleşmesi'ni
              </button>
              <span class="ptlb-agr-plain" @click="kvkkAccepted = !kvkkAccepted">
                okudum ve kabul ediyorum.
              </span>
            </span>
          </div>
          <AppCheckbox
            v-model="promoAccepted"
            label="Yenilikler, promosyonlar ve tanıtım amaçlı iletişime geçilmesine izin veriyorum."
          />
        </div>

        <div v-if="currentMode === 'login'" class="ptlb-forgot-row">
          <NuxtLink to="/sifremi-unuttum" class="ptlb-forgot-link">Şifremi Unuttum</NuxtLink>
        </div>

        <AppButton type="submit" variant="primary" size="lg" block :loading="auth.loading.value">
          {{
            currentMode === 'login'
              ? 'Giriş Yap'
              : currentMode === 'register'
                ? 'Üye Ol'
                : 'Bağlantı Gönder'
          }}
        </AppButton>
      </form>

      <template v-if="currentMode !== 'reset'">
        <div class="ptlb-auth-divider"><span>veya</span></div>
        <AppButton variant="outline" size="md" block @click="handleGoogleLogin">
          Google ile Devam Et
        </AppButton>
      </template>

      <div v-else class="ptlb-auth-footer">
        Giriş ekranına dönmek için <NuxtLink to="/giris">tıklayın</NuxtLink>
      </div>
    </div>

    <AppModalBackdrop :open="Boolean(activeAgreement)" @close="activeAgreement = null">
      <div
        v-if="activeAgreement"
        class="ptlb-agr-modal"
        role="dialog"
        :aria-label="activeAgreement === 'membership' ? 'Üyelik Sözleşmesi' : 'K.V.K.K. Sözleşmesi'"
      >
        <div class="ptlb-agr-modal__head">
          <h3>{{ activeAgreement === 'membership' ? 'Üyelik Sözleşmesi' : 'K.V.K.K. Sözleşmesi' }}</h3>
          <button
            type="button"
            class="ptlb-agr-modal__close"
            aria-label="Kapat"
            @click="activeAgreement = null"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </div>

        <div class="ptlb-agr-modal__body">
          <template v-if="activeAgreement === 'membership'">
            <p><strong>1. TARAFLAR</strong></p>
            <p>
              İşbu Üyelik Sözleşmesi, eğitim amaçlı geliştirilen Petlebi e-ticaret demo platformu ("PLATFORM") ile siteye elektronik ortamda onay vererek üye olan kullanıcı ("ÜYE") arasında karşılıklı olarak kabul edilerek yürürlüğe girmiştir.
            </p>
            <p><strong>2. TANIMLAR</strong></p>
            <p>
              "ÜYE": Siteye üye olan ve sunulan hizmetlerden işbu sözleşmede belirtilen koşullar dahilinde yararlanan gerçek ve/veya tüzel kişileri ifade eder.
            </p>
            <p>
              "ZİYARETÇİ": Çevrimiçi ortamdan siteye erişen, sayfaları inceleyen ve üye girişi yapmadan işlem yapan kullanıcıları ifade eder.
            </p>
            <p><strong>3. SÖZLEŞMENİN KONUSU VE KAPSAMI</strong></p>
            <p>
              İşbu sözleşmenin konusu, platformda sunulan e-ticaret, topluluk (Pati Kulüp) ve bilgilendirme hizmetlerinden yararlanma şartlarının ve tarafların hak ile yükümlülüklerinin belirlenmesidir. ÜYE, işbu sözleşme hükümlerini onaylamakla birlikte sitede yer alan kullanım, gizlilik ve sipariş koşullarına ilişkin tüm açıklamalara uymayı kabul ve taahhüt eder.
            </p>
            <p><strong>4. ÜYELİK VE KULLANIM ŞARTLARI</strong></p>
            <p>
              4.1. Üyelik işlemleri, kayıt formunun doğru ve eksiksiz biçimde doldurulup elektronik onay verilmesi ile tamamlanır. ÜYE, verdiği ad, soyad, e-posta adresi ve telefon bilgilerinin güncel ve gerçeğe uygun olduğunu kabul eder.
            </p>
            <p>
              4.2. ÜYE kendisine ait şifrenin gizliliğini korumakla yükümlüdür; üçüncü kişilerle paylaşılmasından doğabilecek sorumluluk ÜYE'ye aittir.
            </p>
            <p>
              4.3. 18 yaşından küçük kişiler yasal temsilci onayı olmaksızın alışveriş ve üyelik işlemi gerçekleştiremez.
            </p>
            <p><strong>5. TARAFLARIN HAK VE YÜKÜMLÜLÜKLERİ</strong></p>
            <p>
              5.1. Platform, satışa sunulan ürünlerin fiyat, kampanya, teslimat ve Para Puan koşullarını güncelleme hakkını saklı tutar; onaylanmış siparişlerde sipariş anındaki koşullar geçerlidir.
            </p>
            <p>
              5.2. ÜYE, teslimat tarihinden itibaren 14 gün içerisinde ambalajı açılmamış ürünleri iade ve değişim koşulları çerçevesinde iade edebilir.
            </p>
            <p>
              5.3. ÜYE, sitedeki yorum ve topluluk alanlarında hukuka, genel ahlaka ve üçüncü kişi haklarına aykırı içerik paylaşmayacağını kabul eder.
            </p>
            <p><strong>6. FİKRİ MÜLKİYET VE YÜRÜRLÜK</strong></p>
            <p>
              6.1. Sitede yer alan tasarım, yazılım, marka, metin ve görseller üzerindeki fikri ve sınai haklar saklıdır; izinsiz kopyalanamaz ve ticari amaçla kullanılamaz.
            </p>
            <p>
              6.2. İşbu sözleşme ÜYE'nin üyelik formunu onaylamasıyla süresiz olarak yürürlüğe girer ve taraflarca üyelik sonlandırılıncaya kadar geçerliliğini korur.
            </p>
          </template>
          <template v-else>
            <p><strong>1. VERİ SORUMLUSU VE AMAÇ</strong></p>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla tarafımızca aşağıda açıklanan kapsamda işlenebilecektir.
            </p>
            <p><strong>2. İŞLENEN KİŞİSEL VERİLER</strong></p>
            <p>
              Üyelik ve sipariş süreçleri kapsamında kimlik bilgileriniz (ad, soyad), iletişim bilgileriniz (e-posta adresi, cep telefonu numarası), teslimat ve fatura adresi bilgileriniz, sipariş ve favori geçmişiniz ile teknik işlem güvenliği kayıtlarınız işlenmektedir.
            </p>
            <p><strong>3. KİŞİSEL VERİLERİN İŞLENME AMAÇLARI</strong></p>
            <p>
              Toplanan kişisel verileriniz; üyelik hesabınızın oluşturulması ve doğrulanması, mesafeli satış sözleşmesi kapsamındaki siparişlerinizin hazırlanıp kargoya teslim edilmesi, ödeme ve iade işlemlerinin yürütülmesi, müşteri destek taleplerinin yanıtlanması ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.
            </p>
            <p><strong>4. KİŞİSEL VERİLERİN AKTARIMI VE GÜVENLİĞİ</strong></p>
            <p>
              Kişisel verileriniz yalnızca sipariş teslimatı için anlaşmalı kargo şirketleri, ödeme altyapı sağlayıcıları ve kanunen yetkili kamu kurumları ile sınırlı olmak üzere aktarılabilir. Tüm veri iletimi 256-bit SSL şifreleme ile korunur; kredi kartı bilgileriniz sistemlerimizde saklanmaz.
            </p>
            <p><strong>5. TOPLAMA YÖNTEMİ VE HUKUKİ SEBEP</strong></p>
            <p>
              Verileriniz internet sitesi üzerindeki formlar ve elektronik ortam aracılığıyla KVKK'nın 5. maddesinde belirtilen sözleşmenin kurulması/ifası, hukuki yükümlülüğün yerine getirilmesi ve açık rıza hukuki sebeplerine dayanılarak toplanmaktadır.
            </p>
            <p><strong>6. KVKK MADDE 11 KAPSAMINDAKİ HAKLARINIZ</strong></p>
            <p>
              İlgili kişi olarak kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, eksik veya yanlış işlenmişse düzeltilmesini isteme, kanuni şartlar çerçevesinde silinmesini veya yok edilmesini talep etme ve zarara uğramanız halinde giderim talep etme haklarına sahipsiniz.
            </p>
          </template>
        </div>

        <div class="ptlb-agr-modal__foot">
          <button type="button" class="ptlb-agr-close-full" @click="activeAgreement = null">
            Kapat
          </button>
        </div>
      </div>
    </AppModalBackdrop>
  </div>
</template>

<style scoped>
.ptlb-auth-card {
  width: 100%;
  max-width: 420px;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-soft-gray-3);
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
}

.ptlb-auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.ptlb-auth-tab {
  height: 46px;
  border: none;
  background: #f5f5f5;
  color: var(--ptlb-muted);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-bottom: 1px solid var(--ptlb-soft-gray-3);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ptlb-auth-tab + .ptlb-auth-tab {
  border-left: 1px solid var(--ptlb-soft-gray-3);
}

.ptlb-auth-tab.is-active {
  background: var(--ptlb-white);
  color: var(--ptlb-body-color);
  font-weight: 700;
  border-bottom-color: transparent;
}

.ptlb-reset-head {
  padding: 22px 24px 0;
}

.ptlb-auth-title {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 700;
}

.ptlb-auth-sub {
  margin: 0;
  font-size: 13px;
  color: var(--ptlb-muted);
  line-height: 1.5;
}

.ptlb-auth-body {
  padding: 22px 24px 24px;
}

.ptlb-auth-alert {
  background: #fff1f2;
  border: 1px solid #fecdd3;
  color: #be123c;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.ptlb-auth-success {
  background: #eef8f1;
  border: 1px solid #ccead6;
  color: #0d6e4e;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.ptlb-auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-name-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ptlb-pwd-hint {
  margin: 2px 0 0;
  font-size: 11.5px;
  color: var(--ptlb-muted);
}

.ptlb-checks-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 2px 0 4px;
}

.ptlb-agr-row {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 13px;
  color: #333333;
  line-height: 1.45;
}

.ptlb-agr-text {
  line-height: 1.45;
}

.ptlb-agr-plain {
  cursor: pointer;
}

.ptlb-agr-link {
  display: inline;
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  color: var(--ptlb-primary);
  font-weight: 600;
  font-size: inherit;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.ptlb-agr-link:hover {
  color: var(--ptlb-primary-hover);
}

.ptlb-agr-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(800px, 94vw);
  max-height: 86vh;
  background: var(--ptlb-white);
  border-radius: 8px;
  box-shadow: var(--ptlb-shadow-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ptlb-agr-modal__head {
  padding: 16px 24px;
  border-bottom: 1px solid var(--ptlb-soft-gray-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-agr-modal__head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--ptlb-body-color);
}

.ptlb-agr-modal__close {
  border: none;
  background: none;
  padding: 4px;
  cursor: pointer;
  color: var(--ptlb-body-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ptlb-agr-modal__body {
  padding: 20px 24px;
  overflow-y: auto;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ptlb-body-color);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-agr-modal__foot {
  padding: 12px 24px;
  border-top: 1px solid var(--ptlb-soft-gray-3);
  background: var(--ptlb-white);
  display: flex;
}

.ptlb-agr-close-full {
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  background: #6c757d;
  color: var(--ptlb-white);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-agr-close-full:hover {
  background: #5c636a;
}

.ptlb-forgot-row {
  display: flex;
  justify-content: flex-end;
}

.ptlb-forgot-link {
  font-size: 12.5px;
  color: var(--ptlb-muted);
  font-weight: 500;
}

.ptlb-forgot-link:hover {
  color: var(--ptlb-primary);
}

.ptlb-auth-divider {
  position: relative;
  text-align: center;
  margin: 16px 0 12px;
}

.ptlb-auth-divider::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: var(--ptlb-soft-gray-3);
}

.ptlb-auth-divider span {
  position: relative;
  background: var(--ptlb-white);
  padding: 0 10px;
  font-size: 12px;
  color: var(--ptlb-muted);
}

.ptlb-auth-footer {
  margin-top: 16px;
  text-align: center;
  font-size: 13px;
  color: var(--ptlb-muted);
}

.ptlb-auth-footer a {
  color: var(--ptlb-primary);
  font-weight: 700;
}

@media (max-width: 480px) {
  .ptlb-auth-body {
    padding: 18px 16px 20px;
  }
}
</style>
