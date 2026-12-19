<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { Address } from '~/types';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import FormField from '~/components/molecules/FormField.vue';
import { useAuth } from '~/composables/useAuth';
import { useUiStore } from '~/stores/ui';
import { useFormValidation } from '~/composables/useFormValidation';

const auth = useAuth();
const ui = useUiStore();

const isOpen = computed(() => ui.activeDrawer?.type === 'address');

const editingAddress = computed<Address | null>(() => {
  const payload = ui.activeDrawer?.payload;
  if (!payload || typeof payload !== 'object') return null;
  if ('city' in payload && 'district' in payload && 'addressLine' in payload) {
    return payload as Address;
  }
  return null;
});

const form = reactive({
  title: '',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  addressLine: '',
});
const isDefault = ref(true);

const { errors, clearErrors, validateAll, rules } = useFormValidation(form);

watch(isOpen, (open) => {
  if (!open) return;
  clearErrors();
  const src = editingAddress.value;
  if (src) {
    form.title = src.title;
    form.fullName = src.fullName;
    form.phone = src.phone;
    form.city = src.city;
    form.district = src.district;
    form.addressLine = src.addressLine;
    isDefault.value = src.isDefault;
  } else {
    form.title = '';
    form.fullName = auth.user.value ? `${auth.user.value.firstName} ${auth.user.value.lastName}`.trim() : '';
    form.phone = auth.user.value?.phone || '';
    form.city = '';
    form.district = '';
    form.addressLine = '';
    isDefault.value = auth.addresses.value.length === 0;
  }
});

async function submitAddress(): Promise<void> {
  const res = validateAll(form, {
    title: [rules.required('Adres başlığı')],
    fullName: [rules.required('Ad Soyad')],
    phone: [rules.required('Telefon'), rules.phoneTr()],
    city: [rules.required('İl')],
    district: [rules.required('İlçe')],
    addressLine: [rules.required('Açık adres'), rules.minLength(10, 'Açık adres')],
  });
  if (!res.valid) return;

  if (editingAddress.value) {
    await auth.updateAddress({
      ...editingAddress.value,
      title: form.title,
      fullName: form.fullName,
      phone: form.phone,
      city: form.city,
      district: form.district,
      addressLine: form.addressLine,
      isDefault: isDefault.value,
    });
    ui.notify('Adres güncellendi.', 'success');
  } else {
    await auth.addAddress({
      title: form.title,
      fullName: form.fullName,
      phone: form.phone,
      city: form.city,
      district: form.district,
      addressLine: form.addressLine,
      isDefault: isDefault.value,
    });
    ui.notify('Yeni adres eklendi.', 'success');
  }
  ui.closeDrawer();
}
</script>

<template>
  <AppModalBackdrop :open="isOpen" @close="ui.closeDrawer">
    <div class="ptlb-addr-modal" role="dialog" aria-label="Adres Formu">
      <div class="ptlb-am-head">
        <h3>{{ editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h3>
        <button type="button" class="ptlb-am-close" aria-label="Kapat" @click="ui.closeDrawer">
          <AppIcon name="x" :size="20" />
        </button>
      </div>
      <form class="ptlb-am-form" @submit.prevent="submitAddress">
        <FormField label="Adres Başlığı" required :error="errors.title">
          <AppInput v-model="form.title" placeholder="Örn: Ev, İş" :invalid="Boolean(errors.title)" />
        </FormField>
        <div class="ptlb-am-grid">
          <FormField label="Ad Soyad" required :error="errors.fullName">
            <AppInput v-model="form.fullName" placeholder="Ad Soyad" :invalid="Boolean(errors.fullName)" />
          </FormField>
          <FormField label="Telefon" required :error="errors.phone">
            <AppInput v-model="form.phone" placeholder="05XX XXX XX XX" :invalid="Boolean(errors.phone)" />
          </FormField>
        </div>
        <div class="ptlb-am-grid">
          <FormField label="İl" required :error="errors.city">
            <AppInput v-model="form.city" placeholder="İstanbul" :invalid="Boolean(errors.city)" />
          </FormField>
          <FormField label="İlçe" required :error="errors.district">
            <AppInput v-model="form.district" placeholder="Kadıköy" :invalid="Boolean(errors.district)" />
          </FormField>
        </div>
        <FormField label="Açık Adres" required :error="errors.addressLine">
          <textarea
            v-model="form.addressLine"
            rows="3"
            placeholder="Mahalle, sokak, bina ve daire numarası..."
            class="ptlb-am-textarea"
          />
        </FormField>
        <div class="ptlb-am-actions">
          <AppButton variant="ghost" @click="ui.closeDrawer">Vazgeç</AppButton>
          <AppButton type="submit" variant="primary">Kaydet</AppButton>
        </div>
      </form>
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-addr-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(520px, 94vw);
  background: var(--color-white);
  border-radius: 14px;
  padding: 22px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22);
}

.ptlb-am-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.ptlb-am-head h3 {
  margin: 0;
  font-size: 17px;
}

.ptlb-am-close {
  border: none;
  background: none;
  cursor: pointer;
}

.ptlb-am-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-am-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ptlb-am-textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 8px 10px;
  font-family: inherit;
  font-size: 13px;
}

.ptlb-am-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}
</style>
