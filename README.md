# Petlebi.com E-Ticaret Web Uygulaması (Nuxt 3 + TypeScript + Pinia + Express + Firebase)

**GitHub Deposu:** https://github.com/semraozdemir/petlebi-ecommerce

## 1. Seçilen Site ve Gerekçe
Bu proje, **Petlebi.com** evcil hayvan ürünleri e-ticaret platformunu referans almaktadır. Çok seviyeli kategori hiyerarşisi (kedi, köpek, akvaryum, kuş, kemirgen), zengin ürün varyant ve filtreleme yapısı, sepet/hediye/Para Puan akışları ve topluluk modülleri (Pati Kulüp, Yuva Arayanlar) sayesinde SSR, SSG ve CSR render stratejilerini tek uygulamada bütüncül biçimde sergilemeye uygundur. Öğretim üyesinin görsel kullanımı konusundaki açıklaması doğrultusunda katalog verilerinde hedef sitedeki ve benzer ürün/kategori görselleri eksiksiz kullanılmıştır.

## 2. Teknoloji Yığını ve Sayısal Özet
- **Framework:** Nuxt 3 (`nuxt@^3.21.11`), Vue 3 Composition API (`<script setup lang="ts">`, sıfır Options API)
- **Dil:** Katı TypeScript (`strict: true`, `noImplicitAny: true`, sıfır açık `any`, 40+ arayüz/tip)
- **Atomic Design:** **16** Atom · **19** Molecule · **31** Organism · **5** Layout · **33** sayfa bileşeni + `error.vue`
- **Durum ve Mantık:** **6** Pinia store · **8** composable · **4** route middleware
- **Backend / Katalog API:** Yerel Express API (`server-api/`, port `3001`, **15 GET uç noktası**, `1805` ürün, `374` kategori görseli / `364` tam alt kategori kaydı, `174` marka)
- **Kimlik & Veritabanı:** Firebase Authentication & Cloud Firestore (**6 koleksiyon** + `firestore.rules`)
- **Birim Testleri (Bonus):** Vitest (**3 test dosyası / 8 test**: `tests/formatters.test.ts`, `tests/formValidation.test.ts`, `tests/cartStore.test.ts`)

## 3. Kurulum ve Çalıştırma
```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. (Opsiyonel) Firebase Auth/Firestore için .env oluşturun
# Not: .env olmadan da Express Katalog API + yerel demo oturum/sepet akışları sorunsuz çalışır.
cp .env.example .env

# 3. Express API (3001) + Nuxt (3000) uygulamasını birlikte başlatın
npm run dev:all

# Veya ayrı ayrı çalıştırın:
npm run api       # http://localhost:3001/api/health
npm run dev       # http://localhost:3000

# Tip kontrolü, birim testleri (Vitest), üretim derlemesi ve statik HTML üretimi:
npm run typecheck
npm test
npm run build
npm run generate
```

## 4. Klasör Yapısı
```text
├── assets/styles/        # Tasarım tokenları ve temel CSS (tokens.css, base.css)
├── components/
│   ├── atoms/            # 16 saf atom bileşeni (store/API bağımsız)
│   ├── molecules/        # 19 saf molekül bileşeni (yalnızca props/emits)
│   └── organisms/        # 31 organism bileşeni (Header, Footer, HomeBottomSeoSection, FilterSidebar, Modals & Drawers...)
├── composables/          # 8 composable (useAuth, useCart, useProducts, useFormValidation, useFirebaseDb...)
├── layouts/              # 5 sayfa iskeleti (default, listing, auth, checkout, account)
├── middleware/           # 4 rota koruması (auth, guest, cart-not-empty, category-alias)
├── pages/                # 33 sayfa dosyası (SSR, CSR ve SSG)
├── plugins/              # firebase.client.ts, hydrate-stores.client.ts
├── server-api/           # Express sunucusu (index.ts, dataStore.ts) ve server-api/data/*.json
├── stores/               # 6 Pinia store (ui, auth, cart, favorites, catalog, orders)
├── types/                # Merkezi TypeScript arayüzleri (10 modül)
└── utils/                # formatters.ts, productArt.ts, navAndFooter.ts, catalogConstants.ts
```

## 5. Kullanılan Tüm Sayfalar ve Render Modları (`routeRules`)

| Grup | Sayfa / Rota (`pages/`) | Render Modu | Gerekçe |
| :--- | :--- | :--- | :--- |
| **Alışveriş** | `/` (`index.vue`) | SSR (`ssr: true`) | Vitrin ve kampanyaların SEO taraması ve hızlı ilk yüklemesi. |
| **Alışveriş** | `/[categorySlug]` (`[categorySlug].vue`) | SSR | 373 kategori sayfasının filtre, sıralama, sayfalama ve SEO meta etiketleriyle sunumu. |
| **Alışveriş** | `/cok-satanlar` (`cok-satanlar.vue`) | SSR | Çok satanlar listesinin güncel katalog verisiyle sunucuda üretilmesi. |
| **Alışveriş** | `/arama` (`arama.vue`) | SSR | Dinamik arama sorgularının (`?q=`) anlık filtrelenip sunulması. |
| **Alışveriş** | `/urun/[slug]` (`urun/[slug].vue`) | SSR | Ürün detay, galeri, varyant, yorumlar ve Open Graph paylaşım verileri. |
| **Alışveriş** | `/populer-markalar` (`populer-markalar.vue`) | SSR | Marka dizininin arama motorlarınca indekslenmesi. |
| **Alışveriş** | `/marka/[slug]` (`marka/[slug].vue`) | SSR | Marka / mağaza sayfalarının dinamik sıralama ve sayfalama ile sunumu. |
| **Alışveriş** | `/kampanyalar` (`kampanyalar.vue`) | SSR | Aktif indirim ve banka taksit kampanyalarının sunumu. |
| **Topluluk** | `/pati-kulup` (`pati-kulup.vue`), `/yuva-arayanlar` (`yuva-arayanlar.vue`) | SSR | Blog, soru-cevap, ırk rehberi ve sahiplendirme ilanları. |
| **Bilgilendirme** | `/hakkimizda`, `/yardim`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` | SSG (`prerender: true`) | Nadiren değişen statik kurumsal ve yasal sayfaların build sırasında HTML olarak üretilmesi. |
| **Satın Alma** | `/sepet`, `/alisveris/sepet`, `/odeme`, `/alisveris/odeme`, `/siparis-onayi/[id]` | CSR (`ssr: false`) | Kullanıcı sepetine, oturuma ve çok adımlı ödeme durumuna bağımlı akışlar. |
| **Kimlik** | `/giris`, `/giris-yap`, `/uye-ol`, `/sifremi-unuttum` | CSR (`ssr: false`) | Firebase Auth istemci SDK etkileşimi ve `guest` middleware yönlendirmesi. |
| **Hesap** | `/hesabim`, `/hesabim/index`, `/hesabim/siparislerim`, `/hesabim/siparislerim/[id]`, `/hesabim/adreslerim`, `/hesabim/favorilerim`, `/hesabim/yorumlarim`, `/favorilerim` | CSR (`ssr: false`) | Giriş korumalı (`auth` middleware) kişisel profil, adres, sipariş, favori ve değerlendirme ekranları. |
| **Sistem** | `error.vue` | Sistem | 404 bulunamadı ve genel hata yakalama sayfası. |

**Modallar ve Çekmeceler:** `MiniCartDrawer`, `MobileMenuDrawer`, `MobileFilterDrawer`, `OffcanvasDrawer` (taksit, iade, satıcı, mama danışmanı), `AddressFormModal`, `LoginModal`, `QuickViewModal`, `ToastNotification`, `CookieConsentBar`.

## 6. Express API Uç Noktaları (`http://localhost:3001/api`)
- `GET /api/health` — Servis durumu ve kayıt sayıları
- `GET /api/home` — Hero slider, bannerlar, hızlı kategoriler, 4 ürün karuseli, popüler markalar
- `GET /api/banners` — Slider ve vitrin bannerları
- `GET /api/products` — Filtreleme (`category`, `brands`, `minPrice`, `maxPrice`, `minRating`), sıralama (`sort`) ve sayfalama (`page`, `limit`)
- `GET /api/products/:slug` — Tekil ürün detayı
- `GET /api/products/:slug/related` — Benzer ürünler
- `GET /api/categories` — Tüm kategori slug'ları ve mega menü görsel haritası
- `GET /api/categories/:slug` — Kategori bazlı filtreleme, sıralama, sayfalama ve SSS/SEO verileri
- `GET /api/brands` — Marka dizini (`?q=`, `?popular=true`)
- `GET /api/brands/:slug` — Marka mağazası ve sıralama/sayfalama destekli ürünleri
- `GET /api/campaigns` — Kampanyalar ve taksit oranları
- `GET /api/search` — Tam metin arama + sıralama + sayfalama
- `GET /api/search/suggestions` — Canlı arama önerileri
- `GET /api/community` — Pati Kulüp, Yuva Arayanlar, SSS ve kurumsal içerikler
- `GET /api/footer` — Footer popüler linkleri ve güven rozetleri

## 7. Firebase Koleksiyonları (`firestore.rules`)
- `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews` — Tüm koleksiyonlar kullanıcı `uid` bazlı güvenlik kurallarıyla korunur ve oturum açıldığında çift yönlü senkronize edilir.

## 8. Bilinen Eksiklikler / Teslim Notları
- Gerçek ödeme, kargo ve stok entegrasyonları gereksinim belgesi uyarınca simüle edilmiştir.
- `.env` dosyası güvenlik gereği repoya dahil edilmemiştir; projeyi kendi ortamında çalıştırmak isteyenler `.env.example` dosyasını `.env` olarak kopyalayıp kendi Firebase bilgilerini girebilir (anahtar girilmezse uygulama otomatik olarak yerel demo modunda çalışır).
