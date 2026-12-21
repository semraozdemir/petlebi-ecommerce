<script setup lang="ts">
import { ref } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppDivider from '~/components/atoms/AppDivider.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import { useCart } from '~/composables/useCart';
import { useUiStore } from '~/stores/ui';
import { formatPrice } from '~/utils/formatters';

interface Props {
  ctaLabel?: string;
  ctaTo?: string;
  showCouponBox?: boolean;
}

withDefaults(defineProps<Props>(), {
  ctaLabel: 'Alışverişi Tamamla',
  ctaTo: '/odeme',
  showCouponBox: true,
});

const emit = defineEmits<{
  submit: [];
}>();

const cart = useCart();
const ui = useUiStore();
const couponInput = ref('');

function handleApplyCoupon(): void {
  const res = cart.applyCoupon(couponInput.value);
  ui.notify(res.message, res.ok ? 'success' : 'error');
  if (res.ok) {
    couponInput.value = '';
  }
}

function applyQuickCoupon(code: string): void {
  couponInput.value = code;
  handleApplyCoupon();
}
</script>

<template>
  <aside class="ptlb-summary-card">
    <h2 class="ptlb-summary-title">Sipariş Özeti</h2>

    <div class="ptlb-summary-rows">
      <div class="ptlb-sum-row">
        <span>Ürünler Toplamı</span>
        <span>{{ formatPrice(cart.grossSubtotal.value) }}</span>
      </div>
      <div v-if="cart.cartDiscountTotal.value > 0" class="ptlb-sum-row is-discount">
        <span>İndirim Kazancı</span>
        <span>-{{ formatPrice(cart.cartDiscountTotal.value) }}</span>
      </div>
      <div v-if="cart.couponDiscount.value > 0" class="ptlb-sum-row is-discount">
        <span>Kupon ({{ cart.appliedCoupon.value?.code }})</span>
        <span>-{{ formatPrice(cart.couponDiscount.value) }}</span>
      </div>
      <div class="ptlb-sum-row">
        <span>Kargo Ücreti</span>
        <span :class="{ 'is-free': cart.isFreeShipping.value }">
          {{ cart.isFreeShipping.value ? 'Bedava' : formatPrice(cart.shippingFee.value) }}
        </span>
      </div>
    </div>

    <div v-if="showCouponBox" class="ptlb-coupon-box">
      <form v-if="!cart.appliedCoupon.value" class="ptlb-coupon-form" @submit.prevent="handleApplyCoupon">
        <input
          v-model="couponInput"
          type="text"
          placeholder="Kupon Kodu (Örn: PATI10)"
          aria-label="İndirim kupon kodu"
          class="ptlb-coupon-input"
        />
        <AppButton type="submit" variant="outline" size="sm">Uygula</AppButton>
      </form>
      <div v-else class="ptlb-applied-coupon">
        <span>Kupon: <strong>{{ cart.appliedCoupon.value.code }}</strong></span>
        <button type="button" class="ptlb-remove-coupon" @click="cart.removeCoupon">Kaldır</button>
      </div>
      <div v-if="!cart.appliedCoupon.value" class="ptlb-coupon-hints">
        <span>Hızlı kodlar:</span>
        <button type="button" class="ptlb-coupon-chip" @click="applyQuickCoupon('PATI10')">PATI10 (%10)</button>
        <button type="button" class="ptlb-coupon-chip" @click="applyQuickCoupon('PETLEBI50')">PETLEBI50 (50 TL)</button>
        <button type="button" class="ptlb-coupon-chip" @click="applyQuickCoupon('APP250')">APP250 (250 TL)</button>
      </div>
    </div>

    <AppDivider />

    <div class="ptlb-summary-total">
      <span>Ödenecek Tutar</span>
      <strong>{{ formatPrice(cart.finalTotal.value) }}</strong>
    </div>

    <div class="ptlb-parapuan-note">
      <AppIcon name="award" :size="16" color="#78a942" />
      <span>Bu siparişten <strong>{{ formatPrice(cart.paraPuanEarned.value) }}</strong> değerinde Para Puan kazanacaksınız.</span>
    </div>

    <NuxtLink v-if="ctaTo" :to="ctaTo" class="ptlb-cta-link">
      <AppButton variant="primary" size="lg" block>{{ ctaLabel }}</AppButton>
    </NuxtLink>
    <AppButton v-else variant="primary" size="lg" block @click="emit('submit')">
      {{ ctaLabel }}
    </AppButton>
  </aside>
</template>

<style scoped>
.ptlb-summary-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-summary-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.ptlb-summary-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13.5px;
}

.ptlb-sum-row {
  display: flex;
  justify-content: space-between;
}

.ptlb-sum-row.is-discount {
  color: var(--color-accent-green);
  font-weight: 600;
}

.is-free {
  color: var(--color-accent-green);
  font-weight: 700;
}

.ptlb-coupon-form {
  display: flex;
  gap: 8px;
}

.ptlb-coupon-input {
  flex: 1;
  min-width: 0;
  width: 100%;
  height: 36px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 10px;
  font-size: 13px;
  background: var(--color-white);
}

.ptlb-coupon-hints {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--color-text-muted);
}

.ptlb-coupon-chip {
  border: 1px dashed var(--color-border-strong);
  background: var(--color-bg-soft);
  color: var(--color-text);
  border-radius: 4px;
  padding: 2px 7px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-coupon-chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ptlb-applied-coupon {
  background: #eef8f1;
  border: 1px solid #ccead6;
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
}

.ptlb-remove-coupon {
  border: none;
  background: none;
  color: var(--color-primary);
  font-weight: 700;
  cursor: pointer;
}

.ptlb-summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
}

.ptlb-summary-total strong {
  font-size: 20px;
  color: var(--color-primary);
}

.ptlb-parapuan-note {
  background: #f5fbf2;
  border-radius: 8px;
  padding: 9px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.ptlb-cta-link {
  text-decoration: none;
}
</style>
