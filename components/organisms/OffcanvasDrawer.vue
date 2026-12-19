<script setup lang="ts">
import { computed } from 'vue';
import type { DrawerType, Product } from '~/types';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import { useUiStore } from '~/stores/ui';
import { INSTALLMENT_BANKS } from '~/utils/navAndFooter';
import { formatPrice } from '~/utils/formatters';

const ui = useUiStore();

const infoDrawerTypes: DrawerType[] = [
  'installments',
  'returns',
  'description',
  'ai',
  'advisor',
  'seller',
  'criteria',
];

const activeType = computed(() => ui.activeDrawer?.type || null);
const isOpen = computed(() => Boolean(activeType.value && infoDrawerTypes.includes(activeType.value)));

const productPayload = computed<Product | null>(() => {
  const payload = ui.activeDrawer?.payload;
  if (!payload || typeof payload !== 'object') return null;
  if ('title' in payload && 'price' in payload) {
    return payload as Product;
  }
  return null;
});

const drawerTitle = computed(() => {
  switch (activeType.value) {
    case 'installments':
      return 'Taksit Seçenekleri';
    case 'returns':
      return 'Kolay İade ve Değişim Koşulları';
    case 'seller':
      return 'Yetkili Satıcı Güvencesi';
    case 'advisor':
      return 'Petlebi Mama & Bakım Danışmanı';
    default:
      return 'Ürün Bilgilendirmesi';
  }
});

const samplePrice = computed(() => productPayload.value?.price || 1000);
</script>

<template>
  <AppModalBackdrop :open="isOpen" @close="ui.closeDrawer">
    <div class="ptlb-drawer-panel" role="dialog" :aria-label="drawerTitle">
      <div class="ptlb-drawer-head">
        <h3>{{ drawerTitle }}</h3>
        <button type="button" class="ptlb-close-btn" aria-label="Kapat" @click="ui.closeDrawer">
          <AppIcon name="x" :size="20" />
        </button>
      </div>

      <div class="ptlb-drawer-body">
        <template v-if="activeType === 'installments'">
          <p class="ptlb-drawer-lead">
            {{ formatPrice(samplePrice) }} tutarındaki ürün için anlaşmalı banka kartlarına özel taksit planları:
          </p>
          <div class="ptlb-bank-list">
            <div v-for="bank in INSTALLMENT_BANKS" :key="bank.name" class="ptlb-bank-card">
              <div class="ptlb-bank-name" :style="{ color: bank.color }">{{ bank.name }}</div>
              <div class="ptlb-bank-rows">
                <div v-for="m in [2, 3, 6]" :key="m" class="ptlb-bank-row">
                  <span>{{ m }} Taksit</span>
                  <strong>{{ formatPrice((samplePrice * (m === 6 ? 1.05 : 1)) / m) }} / ay</strong>
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="activeType === 'returns'">
          <ul class="ptlb-drawer-list">
            <li>Siparişinizi teslim aldığınız tarihten itibaren <strong>14 gün</strong> içinde iade edebilirsiniz.</li>
            <li>Orijinal ambalajı açılmamış, hasar görmemiş ve son kullanma tarihi bozulmamış tüm ürünler iade kapsamındadır.</li>
            <li>Hesabım &gt; Siparişlerim sayfasından kolayca ücretsiz iade kodu oluşturabilirsiniz.</li>
          </ul>
        </template>

        <template v-else-if="activeType === 'seller'">
          <p class="ptlb-drawer-lead">
            Petlebi.com olarak satışa sunduğumuz tüm markaların <strong>%100 Yetkili Satıcısı</strong> konumundayız.
          </p>
          <p class="ptlb-drawer-lead">
            Ürünlerimiz doğrudan üretici veya resmi Türkiye distribütörlerinden tedarik edilmekte ve iklimlendirilmiş depolarda saklanmaktadır.
          </p>
        </template>

        <template v-else-if="activeType === 'advisor'">
          <p class="ptlb-drawer-lead">
            Dostunuzun yaşına, kilosuna ve hassasiyetine göre porsiyon önerisi almak için uzman ekibimize danışabilirsiniz.
          </p>
          <div class="ptlb-advisor-tip">
            <strong>Hızlı Öneri:</strong> {{ productPayload?.title || 'Seçili ürün' }} için günlük mama değişiminde 7 günlük kademeli geçiş önerilir.
          </div>
        </template>
      </div>

      <div class="ptlb-drawer-foot">
        <AppButton variant="primary" block @click="ui.closeDrawer">Anladım</AppButton>
      </div>
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-drawer-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(440px, 94vw);
  background: var(--color-white);
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 28px rgba(0, 0, 0, 0.16);
}

.ptlb-drawer-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-drawer-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.ptlb-close-btn {
  border: none;
  background: none;
  cursor: pointer;
  padding: 4px;
}

.ptlb-drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  font-size: 13.5px;
  line-height: 1.6;
}

.ptlb-drawer-lead {
  margin: 0 0 12px;
}

.ptlb-bank-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-bank-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
}

.ptlb-bank-name {
  font-weight: 700;
  margin-bottom: 8px;
}

.ptlb-bank-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ptlb-bank-row {
  display: flex;
  justify-content: space-between;
}

.ptlb-drawer-list {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ptlb-advisor-tip {
  background: #f5fbf2;
  border: 1px solid #ccead6;
  border-radius: 8px;
  padding: 12px;
}

.ptlb-drawer-foot {
  padding: 16px 20px;
  border-top: 1px solid var(--color-border);
}
</style>
