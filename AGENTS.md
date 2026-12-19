# AGENTS.md — Petlebi.com E-Ticaret Nuxt 3 Mimari ve Kodlama Kuralları

Bu belge, projede çalışan yapay zekâ ajanları ve geliştiriciler için zorunlu mimari kuralları, teknoloji yığınını ve kalite standartlarını tanımlar.

## 1. Teknoloji Yığını (Değiştirilemez)
- **Framework:** Nuxt 3 (`nuxt@^3.21.11`) + Vue 3 Composition API (`<script setup lang="ts">`)
- **Dil:** Katı TypeScript (`strict: true`, `noImplicitAny: true`)
- **Durum Yönetimi:** Pinia (`@pinia/nuxt`)
- **Veri Servisi:** Yerel Express API (`server-api/`, port `3001`) — harici site scraping veya `json-server` kullanılmaz.
- **Kimlik ve Kalıcılık:** Firebase Authentication & Firestore (`plugins/firebase.client.ts`, `composables/useFirebaseDb.ts`)

## 2. Atomic Design Bağımlılık Yönü (Katı Sınır)
Bağımlılıklar **yalnızca yukarıdan aşağıya** doğrudur:
1. **Atoms (`components/atoms/`):** Yalnızca temel HTML/UI elemanları (`AppButton`, `AppInput`, `AppIcon`, `AppPrice` vb.). Başka hiçbir bileşen, Pinia store, composable veya API çağrısı içeremez.
2. **Molecules (`components/molecules/`):** Yalnızca Atom'ları birleştirir. İletişim **yalnızca `props` ve `emits`** üzerinden yapılır; doğrudan Pinia store veya API çağıramaz.
3. **Organisms (`components/organisms/`):** Atom/Molecule'leri birleştirir; Pinia store'ları ve composable'ları kullanabilir.
4. **Templates (`layouts/`):** Yalnızca sayfa iskeleti ve `<slot />` yapısı içerir; doğrudan API veri çekimi yapmaz.
5. **Pages (`pages/`):** Sayfa verisini `useAsyncData` ile çeker, `useSeoMeta` tanımlar, yüklenme/hata/boş durumlarını yönetir ve Organism'leri bir araya getirir.

## 3. TypeScript ve Bileşen Standartları
- Her `.vue` dosyasında `<script setup lang="ts">` zorunludur; Options API (`data()`, `methods`, `computed: {}`) kesinlikle yasaktır.
- Açık `any` tipi (`: any`, `as any`, `<any>`) kullanılmaz. Tüm veri modelleri `types/` altındaki arayüzlerle tiplenir.
- Hydration uyuşmazlığına (`hydration mismatch`) yol açacak `window`/`localStorage`/`Math.random()` çağrıları SSR render sırasında doğrudan çalıştırılmaz; istemci eklentileri (`*.client.ts`), `onMounted` veya `<ClientOnly>` içine alınır.

## 4. Yasak Pratikler
- `.env` dosyası veya gerçek API anahtarları repoya eklenmez (yalnızca `.env.example` paylaşılır).
- Çalışmayan sahte (dummy) buton veya sahte veri üreten hardcoded sayfa içi diziler bırakılmaz; tüm katalog verileri `server-api/data/*.json` üzerinden Express API'den gelir.
- Tasarım ve gereksinim belgesi dışına taşan ekstra özellikler eklenmez.
