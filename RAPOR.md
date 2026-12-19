# Kısa Yansıtma Raporu — Petlebi.com Nuxt 3 Dönüşüm Projesi

## 1. Karşılaşılan Teknik Zorluklar ve Çözümler
1. **Atomic Design Bağımlılık Sınırlarının Ayrıştırılması:** İlk prototipte molekül seviyesindeki bileşenler (`ProductCard`, `FavoriteButton`, `CartItemRow`) doğrudan Pinia store'larına erişiyordu. Nuxt 3 geçişinde tüm moleküller yalnızca `props` ve `emits` kullanacak şekilde yeniden yazıldı; iş mantığı yalnızca Organism ve Page katmanlarına taşındı.
2. **SSR Hydration Uyumu:** Sepet, favori ve kimlik verilerinin `localStorage` kaynaklı okunması SSR çıktısıyla çakışabiliyordu. Bu sorun `plugins/hydrate-stores.client.ts` eklentisinde `app:mounted` kancası ve `GlobalOverlays` içinde `<ClientOnly>` kullanılarak tamamen çözüldü; `AppInput` bileşeninde deterministik olmayan id üretimi `useId()` ile değiştirildi.
3. **Katı TypeScript Şeması (`strict: true`, sıfır `any`):** 1283 ürün ve 373 kategori verisini Express API ile Nuxt sayfaları arasında tipli taşımak için `types/` altında 40+ arayüz tanımlandı. `UserProfile` ve `Address` alanlarındaki tip uyumsuzlukları `nuxt typecheck` yardımıyla giderildi.

## 2. Yapay Zekânın Katkısı ve Doğrulama Süreci
Yapay zekâ aracı; JSON veri dışa aktarımı, 15 GET uç noktalı Express API kurulumu, 40+ TypeScript arayüzünün çıkarılması ve 5 Nuxt layout / 25+ sayfa rotasının iskeletlerinin hızlı oluşturulmasında yüksek verim sağladı. Bununla birlikte üretilen her parça doğrudan kabul edilmedi; API dönüş tipleri, `ProductReview` / `UserProfile` / `BreedGuideItem` alan isimleri, çift layout sarmalama hatası (`odeme.vue`) ve `nuxt typecheck` / `nuxt build` / `nuxt generate` çıktıları tek tek kontrol edilerek düzeltildi.

## 3. Sınırlamalar
- Firebase anahtarları güvenlik gereği repoya dahil edilmediğinden varsayılan ortamda Auth/Firestore işlemleri tarayıcı içi kalıcılık (`localStorage`) geri dönüşü ile çalışır; `.env` girildiğinde doğrudan Firebase Auth + Firestore'a geçer.
- Ortamda `git` aracı yüklü olmadığı için commit geçmişi ve 3–5 dakikalık ekran kaydı teslim öncesi geliştirici ortamında tamamlanmalıdır.
