# Petlebi.com E-Ticaret Web Uygulaması (Nuxt 3 + TypeScript + Pinia + Express + Firebase)

## 1. Seçilen Site ve Gerekçe
Bu proje, **Petlebi.com** evcil hayvan ürünleri e-ticaret platformunu referans almaktadır. Çok seviyeli kategori hiyerarşisi (kedi, köpek, akvaryum, kuş, kemirgen), zengin ürün varyant ve filtreleme yapısı, sepet/hediye/Para Puan akışları ve topluluk modülleri (Pati Kulüp, Yuva Arayanlar) sayesinde SSR, SSG ve CSR render stratejilerini tek uygulamada bütüncül biçimde sergilemeye uygundur.

## 2. Teknoloji Yığını
- **Framework:** Nuxt 3 (`nuxt@^3.21.11`), Vue 3 (`<script setup lang="ts">`)
- **Dil:** Katı TypeScript (`strict: true`, `noImplicitAny: true`, sıfır `any`)
- **Durum Yönetimi:** Pinia (`@pinia/nuxt`)
- **Mimari:** Atomic Design (`atoms` -> `molecules` -> `organisms` -> `layouts` -> `pages`)
- **Backend / Katalog API:** Yerel Express API (`server-api/`, port `3001`)
- **Kimlik & Veritabanı:** Firebase Authentication & Cloud Firestore (`firestore.rules`)

## 3. Kurulum ve Çalıştırma
```bash
# 1. Bağımlılıkları yükleyin
npm install --legacy-peer-deps

# 2. Ortam değişkenlerini kopyalayın ve Firebase değerlerini girin (isteğe bağlı, boşken demo/localStorage modu aktiftir)
cp .env.example .env

# 3. Express API (3001) + Nuxt (3000) uygulamasını birlikte başlatın
npm run dev:all

# Veya ayrı ayrı çalıştırın:
npm run api       # http://localhost:3001/api/health
npm run dev       # http://localhost:3000

# Üretim derlemesi & statik üretim:
npm run typecheck
npm run build
npm run generate
```

## 4. Klasör Yapısı
```text
├── assets/styles/        # Tasarım tokenları ve temel CSS (tokens.css, base.css)
├── components/
│   ├── atoms/            # 16 saf atom bileşeni (AppButton, AppInput, AppIcon, AppPrice...)
│   ├── molecules/        # 19 saf molekül bileşeni (ProductCard, CartItemRow, SearchBar...)
│   └── organisms/        # SiteHeader, FilterSidebar, ProductCardGrid, Modals & Drawers...
├── composables/          # 8 composable (useAuth, useCart, useProducts, useFormValidation...)
├── layouts/              # 5 sayfa iskeleti (default, auth, checkout, account, listing)
├── middleware/           # 4 rota koruması (auth, guest, cart-not-empty, category-alias)
├── pages/                # SSR, CSR ve SSG sayfaları
├── plugins/              # firebase.client.ts, hydrate-stores.client.ts
├── server-api/           # Express sunucusu ve server-api/data/*.json katalog dosyaları
├── stores/               # 6 Pinia store (ui, auth, cart, favorites, catalog, orders)
├── types/                # Merkezi TypeScript arayüzleri
└── utils/                # SSR-güvenli yardımcı fonksiyonlar ve navigasyon sabitleri
```

## 5. Render Modları (`routeRules`) ve Gerekçeleri

| Rota | Render Modu | Gerekçe |
| :--- | :--- | :--- |
| `/` | SSR (`ssr: true`) | Vitrin ürünlerinin arama motorlarınca taranması ve hızlı ilk boyama (FCP). |
| `/[categorySlug]` | SSR | 373 kategori sayfasının dinamik filtre/sayfalama ve SEO meta etiketleriyle sunumu. |
| `/urun/[slug]` | SSR | Ürün detay, fiyat, stok ve Open Graph paylaşım bilgilerinin sunucuda üretilmesi. |
| `/cok-satanlar`, `/arama` | SSR | Dinamik sorgu parametrelerine göre güncel katalog sonuçlarının anlık sunumu. |
| `/marka/[slug]`, `/populer-markalar` | SSR | Marka sayfalarının SEO indexlenebilirliği. |
| `/kampanyalar`, `/pati-kulup`, `/yuva-arayanlar` | SSR | Güncel kampanya, blog ve sahiplendirme ilanlarının hızlı ilk yüklenmesi. |
| `/hakkimizda`, `/yardim`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` | SSG (`prerender: true`) | Nadiren değişen statik kurumsal sayfaların derleme sırasında HTML olarak üretilmesi. |
| `/sepet`, `/odeme`, `/siparis-onayi/[id]` | CSR (`ssr: false`) | Kullanıcı oturumu ve tarayıcı sepet/adres durumuna bağımlı kişiselleştirilmiş akış. |
| `/giris`, `/uye-ol`, `/sifremi-unuttum` | CSR (`ssr: false`) | Firebase Auth istemci SDK etkileşimi ve kullanıcıya özel yönlendirme. |
| `/hesabim/**`, `/favorilerim` | CSR (`ssr: false`) | Kişisel sipariş, adres, pet profili ve favori verilerinin auth korumalı gösterimi. |

## 6. Express API Uç Noktaları (`http://localhost:3001/api`)
- `GET /api/health` — Servis durumu ve kayıt sayıları
- `GET /api/home` — Hero slider, bannerlar, hızlı kategoriler, 4 ürün karuseli, popüler markalar
- `GET /api/banners` — Slider ve vitrin bannerları
- `GET /api/products` — Filtreleme (`category`, `brands`, `minPrice`, `maxPrice`, `minRating`), sıralama (`sort`) ve sayfalama (`page`, `limit`)
- `GET /api/products/:slug` — Tekil ürün detayı
- `GET /api/products/:slug/related` — Benzer ürünler
- `GET /api/categories` — Tüm kategori slug'ları ve ana menü ağacı
- `GET /api/categories/:slug` — Kategori bazlı filtreleme, sıralama, sayfalama ve alt kategori/SSS verileri
- `GET /api/brands` — Marka dizini (`?q=`, `?popular=true`)
- `GET /api/brands/:slug` — Marka mağazası ve sıralama/sayfalama destekli ürünleri
- `GET /api/campaigns` — Kampanyalar ve taksit oranları
- `GET /api/search` — Tam metin arama + sıralama + sayfalama
- `GET /api/search/suggestions` — Canlı arama önerileri
- `GET /api/community` — Pati Kulüp, Yuva Arayanlar, SSS ve kurumsal içerikler
- `GET /api/footer` — Footer popüler linkleri ve güven rozetleri

## 7. Firebase Koleksiyonları (`firestore.rules`)
- `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`

## 8. Bilinen Eksiklikler / Kullanıcı Tarafında Yapılacaklar
- Bu ortamda `git` kurulu olmadığı için versiyon kontrolü commit geçmişi kullanıcı makinesinde oluşturulmalıdır.
- 3–5 dakikalık ekran kaydı demo videosu teslim öncesi kullanıcı tarafından kaydedilmelidir.
- Gerçek Firebase projesi ile test edilmek istenirse `.env.example` şablonundan `.env` oluşturulup kendi Firebase anahtarları girilmelidir (aksi halde güvenli `localStorage` demo modu çalışır).
