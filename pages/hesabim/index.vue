<script setup lang="ts">
import { reactive, ref } from 'vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import FormField from '~/components/molecules/FormField.vue';
import { useAuth } from '~/composables/useAuth';
import { useFormValidation } from '~/composables/useFormValidation';
import { useUiStore } from '~/stores/ui';

const auth = useAuth();
const ui = useUiStore();

const profileForm = reactive({
  firstName: auth.user.value?.firstName || '',
  lastName: auth.user.value?.lastName || '',
  phone: auth.user.value?.phone || '',
});

const { errors, validateAll, rules } = useFormValidation(profileForm);

const showPetForm = ref(false);
const petForm = reactive({
  name: '',
  type: 'Kedi',
  breed: '',
  age: '',
});

function saveProfile(): void {
  const res = validateAll(profileForm, {
    firstName: [rules.required('Ad')],
    lastName: [rules.required('Soyad')],
    phone: [rules.required('Telefon'), rules.phoneTr()],
  });
  if (!res.valid) return;
  auth.updateUserProfile({
    firstName: profileForm.firstName,
    lastName: profileForm.lastName,
    phone: profileForm.phone,
  });
  ui.notify('Profil bilgileriniz güncellendi.', 'success');
}

function submitPet(): void {
  if (!petForm.name.trim()) {
    ui.notify('Lütfen dostunuzun adını girin.', 'error');
    return;
  }
  auth.addPet({
    name: petForm.name.trim(),
    type: petForm.type,
    breed: petForm.breed.trim() || 'Belirtilmedi',
    age: petForm.age.trim() || '1 Yaş',
    sterilized: false,
  });
  petForm.name = '';
  petForm.breed = '';
  petForm.age = '';
  showPetForm.value = false;
  ui.notify('Evcil dostunuz profilinize eklendi!', 'success');
}
</script>

<template>
  <div class="ptlb-profile-page">
    <h2>Profil Bilgilerim</h2>

    <form class="ptlb-prof-form" @submit.prevent="saveProfile">
      <div class="ptlb-prof-grid">
        <FormField label="Ad" required :error="errors.firstName">
          <AppInput v-model="profileForm.firstName" :invalid="Boolean(errors.firstName)" />
        </FormField>
        <FormField label="Soyad" required :error="errors.lastName">
          <AppInput v-model="profileForm.lastName" :invalid="Boolean(errors.lastName)" />
        </FormField>
      </div>
      <div class="ptlb-prof-grid">
        <FormField label="E-posta Adresi">
          <AppInput :model-value="auth.user.value?.email || ''" :disabled="true" />
        </FormField>
        <FormField label="Telefon" required :error="errors.phone">
          <AppInput v-model="profileForm.phone" :invalid="Boolean(errors.phone)" />
        </FormField>
      </div>
      <div>
        <AppButton type="submit" variant="primary">Bilgilerimi Güncelle</AppButton>
      </div>
    </form>

    <hr class="ptlb-prof-hr" />

    <div class="ptlb-pets-head">
      <h3>Patili Dostlarım ({{ auth.pets.value.length }})</h3>
      <AppButton variant="outline" size="sm" @click="showPetForm = !showPetForm">
        {{ showPetForm ? 'Formu Kapat' : '+ Dost Ekle' }}
      </AppButton>
    </div>

    <form v-if="showPetForm" class="ptlb-pet-form" @submit.prevent="submitPet">
      <AppInput v-model="petForm.name" placeholder="Adı (Örn: Pamuk)" />
      <select v-model="petForm.type" class="ptlb-pet-select">
        <option value="Kedi">Kedi</option>
        <option value="Köpek">Köpek</option>
        <option value="Kuş">Kuş</option>
        <option value="Kemirgen">Kemirgen</option>
      </select>
      <AppInput v-model="petForm.breed" placeholder="Irkı (Örn: Tekir)" />
      <AppInput v-model="petForm.age" placeholder="Yaşı (Örn: 2 Yaş)" />
      <AppButton type="submit" variant="primary" size="sm">Kaydet</AppButton>
    </form>

    <div v-if="auth.pets.value.length === 0" class="ptlb-empty-pets">
      Henüz eklenmiş bir evcil dost profili yok.
    </div>

    <div v-else class="ptlb-pets-grid">
      <div v-for="pet in auth.pets.value" :key="pet.id" class="ptlb-pet-card">
        <div>
          <strong>{{ pet.name }}</strong>
          <p>{{ pet.type }} • {{ pet.breed }} • {{ pet.age }}</p>
        </div>
        <button type="button" class="ptlb-pet-del" @click="auth.removePet(pet.id)">Sil</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ptlb-profile-page h2 {
  margin: 0 0 16px;
  font-size: 19px;
}

.ptlb-prof-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ptlb-prof-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.ptlb-prof-hr {
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 24px 0;
}

.ptlb-pets-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.ptlb-pets-head h3 {
  margin: 0;
  font-size: 17px;
}

.ptlb-pet-form {
  display: grid;
  grid-template-columns: repeat(4, 1fr) auto;
  gap: 8px;
  background: var(--color-bg-soft);
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 14px;
}

.ptlb-pet-select {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0 10px;
  height: 40px;
  font-family: inherit;
}

.ptlb-empty-pets {
  color: var(--color-text-muted);
  font-size: 13.5px;
}

.ptlb-pets-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.ptlb-pet-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ptlb-pet-card p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.ptlb-pet-del {
  border: none;
  background: none;
  color: var(--color-primary);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 720px) {
  .ptlb-prof-grid,
  .ptlb-pets-grid,
  .ptlb-pet-form {
    grid-template-columns: 1fr;
  }
}
</style>
