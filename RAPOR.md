# Kısa Yansıtma Raporu — Petlebi.com Nuxt 3 Dönüşüm Projesi

## 1. Karşılaşılan Teknik Zorluklar ve Çözümler
1. **Atomic Design Bağımlılık Sınırlarının Ayrıştırılması:** İlk prototipte molekül seviyesindeki bileşenler (`ProductCard`, `FavoriteButton`, `CartItemRow`) doğrudan Pinia store'larına erişiyordu. Nuxt 3 geçişinde tüm moleküller (`19` adet) yalnızca `props` ve `emits` kullanacak şekilde yeniden yazıldı; `CategoryTile.vue` molekülü de `QuickCategoryGrid.vue` içine bağlanarak tüm moleküllerin aktif kullanımı sağlandı.
2. **SSR Hydration Uyumu ve Vite 7 Dev Ön-Isınma Düzeltmesi:** Sepet, favori ve kimlik verilerinin tarayıcı deposundan okunması SSR çıktısıyla çakışabiliyordu; `plugins/hydrate-stores.client.ts` (`app:mounted`), `<ClientOnly>` (`GlobalOverlays`) ve `AppInput` içindeki `useId()` ile çözüldü. Ayrıca Vite 7 `warmup` aşamasında Nitro'dan önce `#app-manifest` istenmesi nedeniyle oluşan yarış durumu `nuxt.config.ts` içine `build:before` kancası eklenerek kalıcı olarak giderildi.
3. **Katı TypeScript Şeması (`strict: true`, sıfır `any`):** Katalogdaki **`1.805` ürün**, **`373` kategori slug'ı** (`364` tam alt kategori kaydı) ve **`174` marka** verisini Express API ile Nuxt sayfaları arasında tipli taşımak için `types/` altında `72` arayüz/tip tanımlandı; alan uyuşmazlıkları `nuxt typecheck` yardımıyla sıfır hataya indirildi.
4. **Favoriler API Filtresi, Görseller ve Firestore Senkronizasyonu:** Favoriler sayfasının tüm kataloğu indirmek zorunda kalmaması için `/api/products` ucuna `?ids=` filtresi (`limit` üst sınırı `5000`) ve `useCatalogStore.fetchProductsByIds` metodu ile hata/tekrar dene durumu eklendi. Mega menü için `374` görsel eşlendi ve Firebase Auth değişiminde 6 Firestore koleksiyonu (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) çift yönlü senkronize edildi.

## 2. Yapay Zekânın Katkısı ve Doğrulama Süreci
Yapay zekâ aracı; `15` GET uç noktalı Express API kurulumu, `72` TypeScript arayüzünün çıkarılması, `5` Nuxt layout / `33` sayfa dosyasının oluşturulması, 5 evcil hayvan kategorisi verilerinin senkronizasyonu ve `77+` parçalı anlamlı Git commit geçmişinin düzenlenmesinde yüksek verim sağladı. Üretilen çıktılar körü körüne kabul edilmedi:
- `ProductReview`, `UserProfile`, `Address` ve `BreedGuideItem` alan uyuşmazlıkları yakalanıp düzeltildi.
- `odeme.vue` sayfasındaki çift layout sarmalama hatası ve ücretsiz kargo/kupon kodu tutarsızlıkları (`999 TL` / `PATI10`) tespit edilip giderildi.
- Tüm veri çeken sayfalarda yüklenme, hata (`favorilerim.vue` dahil) ve boş durum (`kampanyalar.vue`, `pati-kulup.vue`) ekranları ile herkese açık sayfalardaki Open Graph etiketleri tamamlandı.
- Temel sepet hesaplamaları, Türkçe formatlayıcılar ve form doğrulama kuralları için **Vitest** birim testleri eklendi; `npm run typecheck`, `npm test`, `npm run build` ve `npm run generate` doğrulandı.

## 3. Sınırlamalar
- Gerçek ödeme, kargo ve stok API'leri gereksinim belgesi gereği simüle edilmiştir.
- `.env` dosyası güvenlik gereği repoya dahil edilmediğinden, projeyi başka bir ortamda çalıştıracak kullanıcıların `.env.example` şablonundan kendi `.env` dosyasını oluşturması gerekir (anahtar girilmediğinde demo/`localStorage` modu devreye girer).
