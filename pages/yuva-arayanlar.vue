<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { AdoptionListing, ApiResponse, CommunityPayload } from '~/types';
import BreadcrumbNav from '~/components/molecules/BreadcrumbNav.vue';
import AdoptionCard from '~/components/molecules/AdoptionCard.vue';
import FormField from '~/components/molecules/FormField.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import AppInput from '~/components/atoms/AppInput.vue';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import { useUiStore } from '~/stores/ui';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;
const ui = useUiStore();

const typeFilter = ref('Tümü');
const filterTabs = ['Tümü', 'Kedi', 'Köpek', 'Kuş', 'Kemirgen'];
const selectedListing = ref<AdoptionListing | null>(null);
const createModalOpen = ref(false);
const customListings = ref<AdoptionListing[]>([]);
const formError = ref('');

const draft = reactive({
  name: '',
  species: 'Kedi',
  city: '',
  age: '',
  story: '',
});

const SPECIES_IMAGE_MAP: Record<string, string> = {
  Kedi: 'https://images.petlebi.com/v7/_ptlb/up/adopt/sm_1287051_1796204654_6117.jpg',
  Köpek: 'https://images.petlebi.com/v7/_ptlb/up/adopt/sm_1287000_1796196884_2047.jpg',
  Kuş: 'https://images.petlebi.com/v7/_ptlb/up/ecommerce/product/sm_gold-wings-muhabbet-kusu-yemi-314958356.jpg',
  Kemirgen: 'https://images.petlebi.com/v7/_ptlb/up/ecommerce/product/sm_gold-wings-tavsan-yemi-386116194.jpg',
};

function mapTurQuery(raw: unknown): string {
  const val = String(raw || '').toLocaleLowerCase('tr-TR');
  if (val === 'kedi') return 'Kedi';
  if (val === 'kopek' || val === 'köpek') return 'Köpek';
  if (val === 'kus' || val === 'kuş') return 'Kuş';
  if (val === 'kemirgen') return 'Kemirgen';
  return 'Tümü';
}

watch(
  () => route.query.tur,
  (tur) => {
    typeFilter.value = mapTurQuery(tur);
  },
  { immediate: true },
);

watch(
  () => route.query.ilanVer,
  (flag) => {
    if (flag === '1' || flag === 'true') {
      createModalOpen.value = true;
    }
  },
  { immediate: true },
);

const { data, pending, error, refresh } = await useAsyncData('adoption-list', async () => {
  const res = await $fetch<ApiResponse<CommunityPayload>>(`${apiBase}/community`);
  return res.data.adoptionListings;
});

useSeoMeta({
  title: 'Yuva Arayan Dostlarımız | Petlebi.com',
  description: 'Ücretsiz sahiplendirme ilanları ile kedi ve köpek dostlarımıza sıcak bir yuva bulun.',
  ogTitle: 'Yuva Arayanlar | Petlebi.com',
  ogDescription: 'Ücretsiz evcil hayvan sahiplendirme ilanları.',
  ogType: 'website',
});

const visibleListings = computed(() => {
  const list = [...customListings.value, ...(data.value || [])];
  if (typeFilter.value === 'Tümü') return list;
  const target = typeFilter.value.toLocaleLowerCase('tr-TR');
  return list.filter(
    (item) =>
      item.species.toLocaleLowerCase('tr-TR').includes(target) ||
      (item.petType || '').toLocaleLowerCase('tr-TR').includes(target === 'köpek' ? 'kopek' : target === 'kuş' ? 'kus' : target),
  );
});

function contactOwner(item: AdoptionListing): void {
  selectedListing.value = item;
}

function sendApplication(): void {
  if (!selectedListing.value) return;
  ui.notify(`${selectedListing.value.name} için sahiplenme talebiniz iletildi.`, 'success');
  selectedListing.value = null;
}

function openCreateModal(): void {
  formError.value = '';
  createModalOpen.value = true;
}

function submitListing(): void {
  if (draft.name.trim().length < 2) {
    formError.value = 'Lütfen ilan başlığı / dostumuzun adını en az 2 karakter girin.';
    return;
  }
  if (draft.city.trim().length < 2) {
    formError.value = 'Lütfen şehir bilgisini girin.';
    return;
  }
  if (draft.age.trim().length < 1) {
    formError.value = 'Lütfen yaş bilgisini girin.';
    return;
  }
  if (draft.story.trim().length < 10) {
    formError.value = 'Lütfen en az 10 karakterlik kısa bir açıklama yazın.';
    return;
  }
  formError.value = '';
  const species = draft.species;
  customListings.value.unshift({
    id: `ad-user-${Date.now()}`,
    name: draft.name.trim(),
    petType: species === 'Köpek' ? 'kopek' : species === 'Kuş' ? 'kus' : species.toLocaleLowerCase('tr-TR'),
    species: `${species} Sahiplenme`,
    city: draft.city.trim(),
    age: draft.age.trim(),
    gender: 'Ücretsiz Sahiplendirme',
    vaccinated: true,
    story: draft.story.trim(),
    image: SPECIES_IMAGE_MAP[species] || SPECIES_IMAGE_MAP.Kedi,
  });
  draft.name = '';
  draft.city = '';
  draft.age = '';
  draft.story = '';
  createModalOpen.value = false;
  typeFilter.value = 'Tümü';
  ui.notify('Sahiplendirme ilanınız başarıyla listeye eklendi!', 'success');
}
</script>

<template>
  <div class="ptlb-container ptlb-adopt-page">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Yuva Arayanlar' }]" />

    <div class="ptlb-adopt-head">
      <div>
        <h1>Yuva Arayanlar ({{ visibleListings.length }})</h1>
        <p>Satın Alma, Sahiplen! Sevimli dostlarımıza ömürlük yuva olun.</p>
      </div>
      <div class="ptlb-adopt-actions">
        <div class="ptlb-adopt-filters">
          <button
            v-for="t in filterTabs"
            :key="t"
            type="button"
            :class="{ 'is-active': typeFilter === t }"
            @click="typeFilter = t"
          >
            {{ t }}
          </button>
        </div>
        <AppButton variant="primary" size="sm" @click="openCreateModal">
          Ücretsiz İlan Ver
        </AppButton>
      </div>
    </div>

    <div v-if="pending" class="ptlb-adopt-box">İlanlar yükleniyor...</div>
    <div v-else-if="error" class="ptlb-adopt-box">
      <p>Sahiplendirme ilanları yüklenemedi.</p>
      <AppButton variant="primary" @click="() => refresh()">Tekrar Dene</AppButton>
    </div>
    <div v-else-if="visibleListings.length === 0" class="ptlb-adopt-box">
      <p><strong>{{ typeFilter }}</strong> kategorisinde şu an aktif sahiplendirme ilanı bulunmuyor.</p>
      <div class="ptlb-adopt-empty-btns">
        <AppButton variant="outline" @click="typeFilter = 'Tümü'">Tüm İlanları Göster</AppButton>
        <AppButton variant="primary" @click="openCreateModal">İlk İlanı Oluştur</AppButton>
      </div>
    </div>

    <div v-else class="ptlb-adopt-grid">
      <AdoptionCard
        v-for="item in visibleListings"
        :key="item.id"
        :listing="item"
        @select="contactOwner"
      />
    </div>

    <AppModalBackdrop :open="Boolean(selectedListing)" @close="selectedListing = null">
      <div v-if="selectedListing" class="ptlb-adopt-modal">
        <h3>{{ selectedListing.name }} ({{ selectedListing.breed || selectedListing.species }})</h3>
        <p><strong>Şehir:</strong> {{ selectedListing.city }} • <strong>Yaş:</strong> {{ selectedListing.age }}</p>
        <p>{{ selectedListing.story }}</p>
        <div class="ptlb-adopt-modal-btns">
          <AppButton variant="ghost" @click="selectedListing = null">Kapat</AppButton>
          <AppButton variant="primary" @click="sendApplication">Sahiplenme Başvurusu Yap</AppButton>
        </div>
      </div>
    </AppModalBackdrop>

    <AppModalBackdrop :open="createModalOpen" @close="createModalOpen = false">
      <form class="ptlb-adopt-modal ptlb-adopt-form" @submit.prevent="submitListing">
        <h3>Ücretsiz Sahiplendirme İlanı Oluştur</h3>
        <FormField label="İlan Başlığı / Adı" required>
          <AppInput v-model="draft.name" placeholder="Örn: Pamuk - 3 Aylık Tekir Kedi" />
        </FormField>
        <div class="ptlb-adopt-form-row">
          <FormField label="Tür" required>
            <select v-model="draft.species" class="ptlb-adopt-select">
              <option value="Kedi">Kedi</option>
              <option value="Köpek">Köpek</option>
              <option value="Kuş">Kuş</option>
              <option value="Kemirgen">Kemirgen</option>
            </select>
          </FormField>
          <FormField label="Şehir" required>
            <AppInput v-model="draft.city" placeholder="Örn: İstanbul" />
          </FormField>
        </div>
        <FormField label="Yaş" required>
          <AppInput v-model="draft.age" placeholder="Örn: 4 Aylık" />
        </FormField>
        <FormField label="Açıklama" required>
          <textarea
            v-model="draft.story"
            rows="3"
            class="ptlb-adopt-textarea"
            placeholder="Sağlık durumu, karakteri ve sahiplendirme koşulları..."
          />
        </FormField>
        <p v-if="formError" class="ptlb-adopt-form-err">{{ formError }}</p>
        <div class="ptlb-adopt-modal-btns">
          <AppButton type="button" variant="ghost" @click="createModalOpen = false">Vazgeç</AppButton>
          <AppButton type="submit" variant="primary">İlanı Yayınla</AppButton>
        </div>
      </form>
    </AppModalBackdrop>
  </div>
</template>

<style scoped>
.ptlb-adopt-page {
  padding: 14px 0 44px;
}

.ptlb-adopt-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 14px 0 22px;
}

.ptlb-adopt-head h1 {
  margin: 0 0 4px;
  font-size: 22px;
}

.ptlb-adopt-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
}

.ptlb-adopt-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.ptlb-adopt-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ptlb-adopt-empty-btns {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
}

.ptlb-adopt-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ptlb-adopt-form h3 {
  margin: 0 0 4px;
}

.ptlb-adopt-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ptlb-adopt-select,
.ptlb-adopt-textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 9px 10px;
  font-family: inherit;
  font-size: 13.5px;
  background: var(--color-white);
}

.ptlb-adopt-form-err {
  margin: 0;
  color: var(--color-primary);
  font-size: 12.5px;
  font-weight: 600;
}

.ptlb-adopt-filters button {
  border: 1px solid var(--color-border);
  background: var(--color-white);
  border-radius: 20px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ptlb-adopt-filters button.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

.ptlb-adopt-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.ptlb-adopt-box {
  padding: 40px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-white);
}

.ptlb-adopt-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(440px, 94vw);
  background: var(--color-white);
  border-radius: 14px;
  padding: 22px;
}

.ptlb-adopt-modal-btns {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}

@media (max-width: 960px) {
  .ptlb-adopt-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .ptlb-adopt-grid {
    grid-template-columns: 1fr;
  }
}
</style>
