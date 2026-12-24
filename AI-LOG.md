# AI-LOG.md — Yapay Zekâ Destekli Geliştirme Günlüğü

Bu günlük, dönem projesi kapsamında yapay zekâ aracı ile yürütülen geliştirme adımlarını, elde edilen çıktıları, doğrulamaları ve yapılan manuel düzeltmeleri şeffaf biçimde belgeler.

## Kayıt 1 — Proje Analizi ve Nuxt 3 + Express Mimari Geçiş Planı
- **İstem / Görev:** Mevcut Vue/Vite Petlebi klonunun dönem projesi gereksinim belgesine (Nuxt 3, TypeScript strict, Pinia, Atomic Design, Express API, Firebase, SSR/SSG/CSR) tam uyumlu mimariye dönüştürülmesi.
- **Üretilen Çıktı:** `package.json`, `tsconfig.json`, `nuxt.config.ts` ve `routeRules` yapılandırması.
- **Değerlendirme ve Düzeltme:** `oxc-minify` kurulumunda Windows/OneDrive kaynaklı geçici dosya kilidi görüldü; `npx nuxt prepare` tekrar çalıştırılarak tip üretiminin temiz tamamlandığı doğrulandı.

## Kayıt 2 — Katı TypeScript Tiplerinin Tasarımı (`types/`)
- **İstem / Görev:** `Product`, `CategoryListingPayload`, `Order`, `UserProfile`, `CartItem`, `Brand`, `ApiResponse` vb. merkezi arayüzlerin `any` olmadan oluşturulması.
- **Üretilen Çıktı:** `types/` klasörü altında 10 modül ve 40+ interface/type tanımı.
- **Değerlendirme ve Düzeltme:** İlk bileşenlerde geçen `user.name` ve `address.detail` referanslarının `UserProfile` (`firstName`, `lastName`) ve `Address` (`addressLine`) şemasıyla uyumlu hale getirilmesi gerekti; `AuthFormCard`, `AddressFormModal` ve `odeme.vue` güncellendi.

## Kayıt 3 — Katalog Verilerinin JSON Formatına Çıkarılması (`server-api/data/*.json`)
- **İstem / Görev:** Statik ES modülü katalog verilerinin Express API tarafından sunulacak yerel JSON dosyalarına dönüştürülmesi.
- **Üretilen Çıktı:** `products.json` (1283 ürün), `categories.json` (373 kategori slug), `facets.json`, `brands.json` (39 marka), `home.json`, `campaigns.json`, `community.json`.
- **Değerlendirme ve Düzeltme:** `node` betiği ile dışa aktarım sonrası kayıt sayıları doğrulandı.

## Kayıt 4 — Yerel Express Katalog API Sunucusu (`server-api/`)
- **İstem / Görev:** Port 3001 üzerinde en az 12 GET endpoint, filtreleme, sıralama, sayfalama, CORS ve standart hata formatı sunan Express API yazımı.
- **Üretilen Çıktı:** `server-api/dataStore.ts` ve `server-api/index.ts` içinde 15 GET endpoint (`/api/health`, `/api/home`, `/api/products`, `/api/categories/:slug`, `/api/brands/:slug`, `/api/search` vb.).
- **Değerlendirme ve Düzeltme:** `tsx` ile çalışma testi ve `curl` / `Invoke-RestMethod` uç nokta kontrolleri planlandı.

## Kayıt 5 — SSR-Güvenli Yardımcılar ve Navigasyon Sabitleri (`utils/`)
- **İstem / Görev:** Para/tarih formatlama, kategori görselleri, mega menü ağacı ve filtre sabitlerinin TypeScript'e taşınması.
- **Üretilen Çıktı:** `utils/formatters.ts`, `utils/productArt.ts`, `utils/navAndFooter.ts`.
- **Değerlendirme ve Düzeltme:** Tüm fonksiyon parametre ve dönüş tipleri açıkça belirtildi.

## Kayıt 6 — Firebase Auth & Firestore Eklentisi ve Güvenlik Kuralları
- **İstem / Görev:** `.env.example`, `firestore.rules`, `plugins/firebase.client.ts` ve `composables/useFirebaseDb.ts` oluşturularak API anahtarlarının kod tabanından ayrılması.
- **Üretilen Çıktı:** 6 Firestore koleksiyonu (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) ve kullanıcı UID bazlı okuma/yazma kural dosyası.
- **Değerlendirme ve Düzeltme:** `.env` yapılandırılmamış Demo ortamlarında uygulamanın çökmemesi için `localStorage` geri dönüşü (fallback) korundu.

## Kayıt 7 — Hydration Güvenli Pinia Store'ları (`stores/`) ve Middleware (`middleware/`)
- **İstem / Görev:** `auth`, `cart`, `favorites`, `catalog`, `ui`, `orders` store'ları ve `auth`, `guest`, `cart-not-empty`, `category-alias` middleware'lerinin yazımı.
- **Üretilen Çıktı:** 6 Composition API store ve 4 rota middleware'i + `plugins/hydrate-stores.client.ts`.
- **Değerlendirme ve Düzeltme:** Store hidrasyonu `app:mounted` kancasına bağlanarak SSR ve CSR HTML eşleşmesi korundu.

## Kayıt 8 — Saf Atomic Design Katmanı: Atoms (`16`) ve Molecules (`19`)
- **İstem / Görev:** Atom ve Molecule bileşenlerinden tüm store/API bağımlılıklarının temizlenmesi.
- **Üretilen Çıktı:** 16 saf Atom ve yalnızca props/emits ile çalışan 19 saf Molecule (`ProductCard`, `FavoriteButton`, `CartItemRow`, `SearchBar`, `ToastNotification`, `AppInput` vb.).
- **Değerlendirme ve Düzeltme:** Eski projede `ProductCard` içinde doğrudan `useCartStore`/`useUserStore` çağrısı vardı; olaylar (`add-to-cart`, `toggle-favorite`, `quick-view`) Organism katmanına taşındı. `AppInput` id üretimi SSR uyumu için `useId()` ile değiştirildi.

## Kayıt 9 — Organism ve Global Overlay Katmanı (`components/organisms/`)
- **İstem / Görev:** Vitrin karuselleri, yapışkan filtre kenar çubuğu, ürün detay kutusu, mini sepet, mobil menü/filtre çekmeceleri, adres/giriş/hızlı önizleme modallarının yazılması.
- **Üretilen Çıktı:** `ListingShell.vue`, `FilterSidebar.vue`, `ProductCardGrid.vue`, `MiniCartDrawer.vue`, `MobileMenuDrawer.vue`, `MobileFilterDrawer.vue`, `AddressFormModal.vue`, `LoginModal.vue`, `QuickViewModal.vue`, `GlobalOverlays.vue` ve vitrin/detay bileşenleri.
- **Değerlendirme ve Düzeltme:** `GlobalOverlays` içine `<ClientOnly>` sarılarak SSR sırasında modal/toast hydration farkı engellendi.

## Kayıt 10 — Templates / Nuxt Layouts (`layouts/`) ve Sayfaların Oluşturulması (`pages/`)
- **İstem / Görev:** Veri çekmeden arındırılmış 5 layout (`default`, `auth`, `checkout`, `account`, `listing`) ve gereksinim belgesindeki tüm alışveriş, satın alma, kimlik, hesap, bilgilendirme ve hata sayfalarının oluşturulması.
- **Üretilen Çıktı:** 5 Nuxt layout, SSR/CSR/SSG ayrımlı 29 sayfa rotası (sonraki adımlarda yönlendirme ve hesap sayfalarıyla 33 sayfaya genişletildi) ve kök `error.vue`.
- **Değerlendirme ve Düzeltme:** `odeme.vue` sayfasında `definePageMeta({ layout: false })` + `<NuxtLayout name="checkout">` kullanılarak çift layout sarmalama hatası önlendi.

## Kayıt 11 — Tür Uyumu ve Derleme Hatalarının Giderilmesi
- **İstem / Görev:** `nuxt typecheck` çalıştırılarak tüm sayfa ve bileşenlerdeki tip uyuşmazlıklarının yakalanması.
- **Üretilen Çıktı:** `pati-kulup.vue` (`BreedGuideItem` alanları), `yuva-arayanlar.vue` (`species`/`story` alanları) ve `ProductReviewsSection.vue` (`ProductReview` tipi) düzeltildi.
- **Değerlendirme ve Düzeltme:** Manuel alan kontrolleri ve `nuxt typecheck` sonrası son doğrulama çıktıları kontrol edilecek.

## Kayıt 12 — SSG Statik HTML Üretimi ve Uçtan Uca Doğrulama
- **İstem / Görev:** Eski Vite `src/` artıklarının temizlenmesi, `nuxt build` ve `nuxt generate` ile Express API uç noktalarının test edilmesi.
- **Üretilen Çıktı:** Temiz Nuxt 3 dizin yapısı, `.output` SSR ve `.output/public` statik çıktıları.
- **Değerlendirme ve Düzeltme:** Tüm kontrol listesi maddeleri tek tek doğrulanarak belgeler güncellendi.

## Kayıt 13 — Git Kurulumu, 56 Parçalı Commit ve GitHub Deposu Yayını
- **İstem / Görev:** `.gitignore` denetimi (`.env` ve `.vscode/` hariç), en az 50 anlamlı commit kuralına uygun parçalı Git geçmişi oluşturma ve GitHub'a yükleme.
- **Üretilen Çıktı:** `https://github.com/semraozdemir/petlebi-ecommerce` deposuna `main` dalında 56 anlamlı commit ile temiz yükleme.
- **Değerlendirme ve Düzeltme:** İlk `user.email` ayarındaki yazım hatası ve depo adındaki tire farkı push öncesinde yakalanarak düzeltildi; OneDrive eşitlemesiyle geri gelen eski Vite dosyaları temizlendi.

## Kayıt 14 — Görsel Kapsamı, Firestore Çift Yönlü Senkronizasyon ve SEO Denetimi
- **İstem / Görev:** Öğretim üyesinin hedef site görsellerine dair düzeltmesi sonrasında tüm gereksinimlerin yeniden taranması ve eksiklerin giderilmesi.
- **Üretilen Çıktı:** Mega menü için `374` kategori görseli (`MEGA_MENU_ITEM_IMAGES` ve `categories.json`) dolduruldu; `useFirebaseDb.ts` ve `stores/auth.ts` üzerinden 6 Firestore koleksiyonunun (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) oturum açılışında tam okunması ve Türkçe Auth hata mesajları eklendi; ücretsiz kargo (`999 TL`) ve kupon ipucu (`PATI10`) tutarsızlıkları giderildi; tüm herkese açık SSR/SSG sayfalarına Open Graph etiketleri eklendi.
- **Değerlendirme ve Düzeltme:** `npm run typecheck`, `npm run build` ve `npm run generate` tekrar çalıştırılarak sıfır hata doğrulandı.

## Kayıt 15 — Uçtan Uca Kalite Denetimi, Atomic Design İzolasyonu, Sepet İndirim Matematiği ve Rota Sorgu Bağlantıları
- **İstem / Görev:** Tüm projenin gereksinim belgesine ve öğretim üyesinin görsel açıklamasına göre bölüm bölüm denetlenmesi; sepetteki indirim yüzdelerinin ve ilerleme çubuğunun incelenmesi.
- **Üretilen Çıktı:**
  - `server-api/data/products.json` içindeki `1.378` ürün kaydı taranarak `cartDiscountPercent` alanı `Math.round(((oldPrice - price) / oldPrice) * 100)` formülüyle eşitlendi (ör. `N&D 12kg` `%12` → `%13`, `Royal Canin Maltese 1,5kg` `%5` → `%6`); `stores/cart.ts` ve `CartItemRow.vue` hidrasyonda mevcut sepet öğelerini de normalize edecek şekilde güncellendi; `ProductBuyBox.vue` Para Puan oranı `%4` olarak eşitlendi.
  - `CartItemRow.vue` ve `ProductCard.vue` içindeki kardeş molekül (`QuantityStepper`, `FavoriteButton`) importları kaldırılarak saf Atom yapısına geçirildi (sıfır Atomic Design ihlali).
  - Sessiz prop uyuşmazlıkları (`AppProgressBar` `percent`/`value`, `AppRatingStars` `reviewCount`/`count`, `AppPrice` `cartDiscountPercent`/`discountPercent`, `AppIcon` `color`, `AppSkeleton` `radius`, `AppLogo` `height`) ve 5 eksik SVG ikon (`error`, `star-filled`, `rotate-ccw`, `log-out`, `sliders`) giderildi.
  - Pati Kulüp mega menü alt bağlantıları (`?tab=blog|qa|breeds`), Kampanyalar (`?tab=`, `CampaignCard` `copy-code` emit'i), Yuva Arayanlar (`species` filtresi düzeltmesi, `?tur=`, `?ilanVer=1` ilan oluşturma modalı), Kategori Listeleme (`?marka=` ve renk/beden/ırk/yatak filtre parametreleri) ve `MobileMenuDrawer.vue` alt kategori akordeonu eksiksiz bağlandı.
- **Değerlendirme ve Düzeltme:** Otomatik denetim betiği, `npm run typecheck`, `npm run build` ve `npm run generate` çalıştırılarak sıfır ihlal ve sıfır hata doğrulandı.

## Kayıt 16 — Ana Sayfa Açılır Açıklama Alanı ve Gerçek İletişim/Şirket Bilgilerinin Anonimleştirilmesi
- **İstem / Görev:** Ana sayfanın alt kısmına açılır-kapanır bilgilendirme/SEO alanının eklenmesi; footer, iletişim ve yasal metinlerdeki gerçek şirket telefon numarası, vergi no, e-posta ve adres bilgilerinin eğitim amaçlı demo değerleriyle değiştirilmesi.
- **Üretilen Çıktı:**
  - `components/organisms/HomeBottomSeoSection.vue` oluşturuldu (8 özgünleştirilmiş alt başlık, iç kategori `<NuxtLink>` bağlantıları, gradient önizleme ve `Devamını Oku / Gizle` açılır düğmesi) ve `pages/index.vue` altına eklendi.
  - `SiteFooter.vue`, `pages/iletisim.vue`, `AuthFormCard.vue`, `stores/auth.ts` ve `server-api/data/community.json` içindeki `0850 255 10 01`, `destek@petlebi.com`, `7290599225`, `Alaşarköy Mah.` ve şirket ünvanı demo değerlerle (`0850 000 00 00`, `destek@petlebi.example.com`, örnek adres/vergi no) değiştirildi.
  - `server-api/data/facets.json` içindeki 56 kirli HTML (`<a href=...>`, `<div`) parçası temizlendi.
- **Değerlendirme ve Düzeltme:** Metin taraması, `npm run typecheck`, `npm run build` ve `npm run generate` çalıştırılarak doğrulandı.

## Kayıt 17 — 5 Evcil Hayvan Kategorisi Görsel/Ürün Tamamlama, Marka Normalizasyonu ve Canlı Sunucu Doğrulaması
- **İstem / Görev:** Kedi, Köpek, Akvaryum, Kuş ve Kemirgen kategorilerindeki tüm alt kategorilerin ve Mega Menü görsellerinin gerçek ürün/kategori fotoğraflarıyla ayrıştırılması, marka verisinin tutarlılaştırılması ve sıfırdan kurulumda `.env` olmadan dahi eksiksiz çalışır durumun doğrulanması.
- **Üretilen Çıktı:**
  - Canlı hedef kategori ve Mega Menü incelemeleri sonucunda `Kuş` (20 alt kategori), `Akvaryum` (69 alt kategori) ve `Kedi` (85 alt kategori) verileri `server-api/data/products.json` (`1.805` ürün, `1.792` benzersiz gerçek ürün görseli) ve `server-api/data/facets.json` (`364` alt kategori kaydı, 5 hayvan ağacında `0` eksik alt kategori) içerisine işlendi; `categories.json` ve `utils/navAndFooter.ts` `374` kategori görseliyle güncellendi.
  - `server-api/dataStore.ts` içerisine `kusCategories` ve `akvaryumCategories` birleştirildi ve `relatedTiles` görselleri dolduruldu; `pages/[categorySlug].vue` üst şeridindeki ilgili kategori haplarına `28×28` görseller ve `brandSlug` filtresi bağlandı.
  - `server-api/data/brands.json` normalize edilerek `56` fiyat/alias kaynaklı hatalı marka kaydı düzeltildi ve toplam `174` marka (`0` eksik marka) senkronize edildi.
  - `README.md` güncel sayısal metrikler ve opsiyonel `.env` kurulum açıklamasıyla güncellendi; `package.json` `api` betiği `tsx watch` biçimine alındı.
  - `nuxt.config.ts` içerisine `build:before` kancası eklenerek Vite 7 ön-ısınma (`warmup`) aşamasında Nitro henüz derlenmeden önce `.nuxt/manifest/meta/dev.json` dosyasının hazır bulunması sağlandı (`#app-manifest` Pre-transform yarış durumu kalıcı olarak giderildi).
- **Değerlendirme ve Düzeltme:** `npm run typecheck`, `npm run build`, `npm run generate`, statik Atomic/TypeScript/matematik denetimi ve canlı Express API (`3001`) + Nuxt SSR (`3000`) uç nokta/sayfa yanıt testleri sıfır hatayla doğrulandı.

## Kayıt 18 — Gereksinim Denetimi, Ölü Bileşen Bağlantısı, Hata/Boş Durumlar ve Vitest Birim Testleri
- **İstem / Görev:** Tüm projenin gereksinim belgesi ve öğretim üyesinin görsel açıklamasıyla tam uyumluluğunun denetlenmesi; tespit edilen küçük tutarsızlıkların giderilmesi ve bonus birim testlerinin eklenmesi.
- **Üretilen Çıktı:**
  - `components/molecules/CategoryTile.vue` (`variant: 'featured' | 'slider' | 'compact'`) genişletilerek `components/organisms/QuickCategoryGrid.vue` içine bağlandı; 19 molekülün tamamı aktif kullanılır hale getirildi.
  - `stores/catalog.ts` (`productsByIdsError`) ile `pages/favorilerim.vue` ve `pages/hesabim/favorilerim.vue` sayfalarına API hata + `Tekrar Dene` ekranı; `pages/kampanyalar.vue` ve `pages/pati-kulup.vue` sayfalarına boş durum görünümleri eklendi.
  - `vitest.config.ts` ile `tests/formatters.test.ts`, `tests/formValidation.test.ts` ve `tests/cartStore.test.ts` (3 dosya / 8 birim testi) oluşturularak `npm test` betiği eklendi.
  - `RAPOR.md`, `AI-LOG.md` ve `README.md` güncel sayısal metriklerle (`1.805` ürün, `174` marka, `33` sayfa, `19` molekül) senkronize edildi.
- **Değerlendirme ve Düzeltme:** `npm test` (Windows sürücü harfi uyumu doğrulandı), `npm run typecheck`, `npm run build` ve `npm run generate` sıfır hatayla çalıştırıldı.
