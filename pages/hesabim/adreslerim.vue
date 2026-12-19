<script setup lang="ts">
import AppButton from '~/components/atoms/AppButton.vue';
import { useAuth } from '~/composables/useAuth';
import { useUiStore } from '~/stores/ui';

const auth = useAuth();
const ui = useUiStore();

async function deleteAddress(id: string): Promise<void> {
  await auth.removeAddress(id);
  ui.notify('Adres silindi.', 'info');
}
</script>

<template>
  <div class="ptlb-addr-page">
    <div class="ptlb-ap-head">
      <h2>Adreslerim ({{ auth.addresses.value.length }})</h2>
      <AppButton variant="primary" size="sm" @click="ui.openDrawer('address')">
        + Yeni Adres Ekle
      </AppButton>
    </div>

    <div v-if="auth.addresses.value.length === 0" class="ptlb-ap-empty">
      Henüz kayıtlı teslimat adresiniz bulunmuyor.
    </div>

    <div v-else class="ptlb-ap-grid">
      <div v-for="addr in auth.addresses.value" :key="addr.id" class="ptlb-ap-card">
        <div class="ptlb-ap-title">{{ addr.title }}</div>
        <strong>{{ addr.fullName }}</strong>
        <p>{{ addr.addressLine }}</p>
        <p>{{ addr.district }} / {{ addr.city }}</p>
        <small>{{ addr.phone }}</small>

        <div class="ptlb-ap-actions">
          <button type="button" @click="ui.openDrawer('address', addr)">Düzenle</button>
          <button type="button" class="is-del" @click="deleteAddress(addr.id)">Sil</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-ap-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.ptlb-ap-head h2 {
  margin: 0;
  font-size: 19px;
}

.ptlb-ap-empty {
  color: var(--color-text-muted);
  padding: 24px 0;
}

.ptlb-ap-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.ptlb-ap-card {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
}

.ptlb-ap-title {
  font-weight: 700;
  color: var(--color-primary);
}

.ptlb-ap-card p {
  margin: 0;
  color: var(--color-text-muted);
}

.ptlb-ap-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--color-border);
}

.ptlb-ap-actions button {
  border: none;
  background: none;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-ap-actions button.is-del {
  color: var(--color-primary);
}

@media (max-width: 720px) {
  .ptlb-ap-grid {
    grid-template-columns: 1fr;
  }
}
</style>
