<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import FormField from '~/components/molecules/FormField.vue';
import OrderSummaryCard from '~/components/organisms/OrderSummaryCard.vue';
import { useAuth } from '~/composables/useAuth';
import { useCart } from '~/composables/useCart';
import { useOrdersStore } from '~/stores/orders';
import { useUiStore } from '~/stores/ui';
import { useFormValidation } from '~/composables/useFormValidation';

definePageMeta({
  layout: false,
  middleware: ['auth', 'cart-not-empty'],
});

useSeoMeta({
  title: 'Güvenli Ödeme | Petlebi.com',
});

const auth = useAuth();
const cart = useCart();
const ordersStore = useOrdersStore();
const ui = useUiStore();
const router = useRouter();

const step = ref<1 | 2 | 3>(1);
const selectedAddressId = ref<string>(auth.addresses.value[0]?.id || '');
const shippingMethod = ref<'standard' | 'express'>('standard');
const paymentMethod = ref<'card' | 'transfer'>('card');

const cardForm = reactive({
  holder: '',
  number: '',
  expiry: '',
  cvc: '',
});

const { errors, validateAll, rules } = useFormValidation(cardForm);

const activeAddress = computed(() => {
  return (
    auth.addresses.value.find((a) => a.id === selectedAddressId.value) ||
    auth.addresses.value[0] ||
    null
  );
});

const extraShippingCost = computed(() => (shippingMethod.value === 'express' ? 29.9 : 0));

function goToStep2(): void {
  if (!activeAddress.value) {
    ui.notify('Lütfen önce bir teslimat adresi ekleyin.', 'error');
    ui.openDrawer('address');
    return;
  }
  step.value = 2;
}

function goToStep3(): void {
  step.value = 3;
}

function completeOrder(): void {
  if (paymentMethod.value === 'card') {
    const res = validateAll(cardForm, {
      holder: [rules.required('Kart üzerindeki isim')],
      number: [rules.required('Kart numarası'), rules.cardNumber()],
      expiry: [rules.required('Son kullanma tarihi'), rules.cardExpiry()],
      cvc: [rules.required('CVC'), rules.cardCvc()],
    });
    if (!res.valid) return;
  }

  const addr = activeAddress.value;
  const addressSummary = addr
    ? `${addr.addressLine}, ${addr.district} / ${addr.city}`
    : 'Kayıtlı Teslimat Adresi';

  const order = ordersStore.createOrder({
    total: Number((cart.finalTotal.value + extraShippingCost.value).toFixed(2)),
    earnedPuan: Number(cart.paraPuanEarned.value),
    itemsCount: cart.totalItems.value,
    paymentMethod: paymentMethod.value,
    shippingMethod: shippingMethod.value,
    addressSummary,
    items: cart.items.value.map((i) => ({
      id: i.id,
      slug: i.slug,
      title: i.title,
      qty: i.qty,
      price: i.price,
      image: i.image,
    })),
  });

  cart.clearCart();
  ui.notify('Siparişiniz başarıyla alındı!', 'success');
  router.push(`/siparis-onayi/${order.id}`);
}
</script>

<template>
  <div>
    <NuxtLayout name="checkout">
      <template #steps>
        <div class="ptlb-steps-row">
          <div class="ptlb-step" :class="{ 'is-active': step === 1, 'is-done': step > 1 }">
            <span>1</span> Teslimat Adresi
          </div>
          <div class="ptlb-step" :class="{ 'is-active': step === 2, 'is-done': step > 2 }">
            <span>2</span> Kargo Seçimi
          </div>
          <div class="ptlb-step" :class="{ 'is-active': step === 3 }">
            <span>3</span> Ödeme ve Onay
          </div>
        </div>
      </template>

      <div class="ptlb-co-grid">
        <div class="ptlb-co-main">
          <section v-if="step === 1" class="ptlb-co-card">
            <div class="ptlb-co-card-head">
              <h2>1. Teslimat Adresi Seçin</h2>
              <AppButton variant="outline" size="sm" @click="ui.openDrawer('address')">
                + Yeni Adres Ekle
              </AppButton>
            </div>

            <div v-if="auth.addresses.value.length === 0" class="ptlb-no-addr">
              <p>Henüz kayıtlı adresiniz bulunmuyor.</p>
              <AppButton variant="primary" size="sm" @click="ui.openDrawer('address')">Adres Ekle</AppButton>
            </div>

            <div v-else class="ptlb-addr-list">
              <label
                v-for="addr in auth.addresses.value"
                :key="addr.id"
                class="ptlb-addr-opt"
                :class="{ 'is-selected': activeAddress?.id === addr.id }"
              >
                <input v-model="selectedAddressId" type="radio" :value="addr.id" name="address" />
                <div>
                  <strong>{{ addr.title }} — {{ addr.fullName }}</strong>
                  <p>{{ addr.addressLine }}, {{ addr.district }} / {{ addr.city }}</p>
                  <small>{{ addr.phone }}</small>
                </div>
              </label>
            </div>

            <div class="ptlb-co-nav">
              <AppButton variant="primary" size="lg" @click="goToStep2">Kargo Adımına Geç →</AppButton>
            </div>
          </section>

          <section v-else-if="step === 2" class="ptlb-co-card">
            <h2>2. Kargo Seçenekleri</h2>
            <div class="ptlb-ship-opts">
              <label class="ptlb-ship-opt" :class="{ 'is-selected': shippingMethod === 'standard' }">
                <input v-model="shippingMethod" type="radio" value="standard" name="shipping" />
                <div>
                  <strong>Standart Kargo (Yurtiçi / Aras Kargo)</strong>
                  <p>16:00'ya kadar verilen siparişler aynı gün kargoda (999 TL üzeri ücretsiz)</p>
                </div>
              </label>
              <label class="ptlb-ship-opt" :class="{ 'is-selected': shippingMethod === 'express' }">
                <input v-model="shippingMethod" type="radio" value="express" name="shipping" />
                <div>
                  <strong>Özel Randevulu Kurye (+29,90 TL)</strong>
                  <p>Büyükşehir merkezlerinde ertesi gün randevulu teslimat</p>
                </div>
              </label>
            </div>

            <div class="ptlb-co-nav">
              <AppButton variant="ghost" @click="step = 1">← Adrese Dön</AppButton>
              <AppButton variant="primary" size="lg" @click="goToStep3">Ödeme Adımına Geç →</AppButton>
            </div>
          </section>

          <section v-else class="ptlb-co-card">
            <h2>3. Ödeme Yöntemi</h2>
            <div class="ptlb-pay-tabs">
              <button type="button" :class="{ 'is-active': paymentMethod === 'card' }" @click="paymentMethod = 'card'">
                Kredi / Banka Kartı
              </button>
              <button
                type="button"
                :class="{ 'is-active': paymentMethod === 'transfer' }"
                @click="paymentMethod = 'transfer'"
              >
                Havale / EFT
              </button>
            </div>

            <div v-if="paymentMethod === 'card'" class="ptlb-card-form">
              <FormField label="Kart Üzerindeki İsim" required :error="errors.holder">
                <AppInput v-model="cardForm.holder" placeholder="AD SOYAD" :invalid="Boolean(errors.holder)" />
              </FormField>
              <FormField label="Kart Numarası" required :error="errors.number">
                <AppInput
                  v-model="cardForm.number"
                  placeholder="4543 6000 0000 0000"
                  :invalid="Boolean(errors.number)"
                />
              </FormField>
              <div class="ptlb-card-row">
                <FormField label="Son Kullanma (AA/YY)" required :error="errors.expiry">
                  <AppInput v-model="cardForm.expiry" placeholder="12/28" :invalid="Boolean(errors.expiry)" />
                </FormField>
                <FormField label="CVC" required :error="errors.cvc">
                  <AppInput v-model="cardForm.cvc" placeholder="123" :invalid="Boolean(errors.cvc)" />
                </FormField>
              </div>
            </div>

            <div v-else class="ptlb-transfer-note">
              Sipariş onayının ardından IBAN bilgilerimiz e-posta adresinize gönderilecektir. Açıklama kısmına sipariş numaranızı yazmayı unutmayın.
            </div>

            <div class="ptlb-co-nav">
              <AppButton variant="ghost" @click="step = 2">← Kargoya Dön</AppButton>
              <AppButton variant="primary" size="lg" @click="completeOrder">Siparişi Onayla ve Bitir</AppButton>
            </div>
          </section>
        </div>

        <OrderSummaryCard
          :show-coupon-box="false"
          :cta-label="step < 3 ? 'Devam Et' : 'Siparişi Onayla'"
          cta-to=""
          @submit="step === 1 ? goToStep2() : step === 2 ? goToStep3() : completeOrder()"
        />
      </div>
    </NuxtLayout>
  </div>
</template>

<style scoped>
.ptlb-steps-row {
  display: flex;
  gap: 24px;
  padding: 14px 0;
  flex-wrap: wrap;
}

.ptlb-step {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-text-muted);
}

.ptlb-step span {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.ptlb-step.is-active {
  color: var(--color-primary);
}

.ptlb-step.is-active span {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-step.is-done {
  color: var(--color-accent-green);
}

.ptlb-co-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 22px;
  align-items: start;
}

.ptlb-co-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 22px;
}

.ptlb-co-card h2 {
  margin: 0 0 16px;
  font-size: 18px;
}

.ptlb-co-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.ptlb-co-card-head h2 {
  margin: 0;
}

.ptlb-addr-list,
.ptlb-ship-opts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-addr-opt,
.ptlb-ship-opt {
  display: flex;
  gap: 12px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 14px;
  cursor: pointer;
}

.ptlb-addr-opt.is-selected,
.ptlb-ship-opt.is-selected {
  border-color: var(--color-primary);
  background: #fff8f8;
}

.ptlb-addr-opt p,
.ptlb-ship-opt p {
  margin: 4px 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.ptlb-pay-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.ptlb-pay-tabs button {
  flex: 1;
  padding: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-pay-tabs button.is-active {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: #fff5f5;
}

.ptlb-card-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-card-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.ptlb-transfer-note {
  background: var(--color-bg-soft);
  border-radius: 8px;
  padding: 14px;
  font-size: 13.5px;
}

.ptlb-co-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

@media (max-width: 900px) {
  .ptlb-co-grid {
    grid-template-columns: 1fr;
  }
}
</style>
