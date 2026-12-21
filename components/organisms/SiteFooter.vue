<template>
  <footer class="ptlb-footer">
    <section class="ptlb-footer__shopping">
      <div class="ptlb-container ptlb-footer__shopping-grid">
        <div class="ptlb-pillar">
          <div class="ptlb-pillar__icon">
            <AppIcon name="check-circle" :size="38" :stroke-width="1.6" />
          </div>
          <h4 class="ptlb-pillar__title">%100 Orijinal Ürünler</h4>
          <p class="ptlb-pillar__desc">Ürünlerimizi resmi tedarikçilerden alıyoruz. Güvenle kullanın!</p>
        </div>

        <div class="ptlb-pillar">
          <div class="ptlb-pillar__icon">
            <AppIcon name="refresh" :size="38" :stroke-width="1.6" />
          </div>
          <h4 class="ptlb-pillar__title">Ücretsiz Kolay İade</h4>
          <p class="ptlb-pillar__desc">15 gün içinde iade edin, kargo ücreti yok!</p>
        </div>

        <div class="ptlb-pillar">
          <div class="ptlb-pillar__icon">
            <AppIcon name="package" :size="38" :stroke-width="1.6" />
          </div>
          <h4 class="ptlb-pillar__title">Özenli Paketleme</h4>
          <p class="ptlb-pillar__desc">Siparişlerinizi sağlam Petlebi kutularına yerleştiriyor, özenle paketliyoruz.</p>
        </div>

        <div class="ptlb-pillar">
          <div class="ptlb-pillar__icon">
            <AppIcon name="truck" :size="38" :stroke-width="1.6" />
          </div>
          <h4 class="ptlb-pillar__title">Ücretsiz Hızlı Kargo</h4>
          <p class="ptlb-pillar__desc">999 TL ve üzeri tüm siparişlerde Türkiye'nin her yerine kargo BEDAVA!</p>
        </div>
      </div>
    </section>

    <section class="ptlb-footer__popular">
      <div class="ptlb-container ptlb-footer__popular-grid">
        <div>
          <h3 class="ptlb-footer__pop-title">Popüler Kategoriler</h3>
          <ul class="ptlb-footer__cols-3">
            <li v-for="cat in FOOTER_POPULAR_CATS_45" :key="cat.label">
              <NuxtLink :to="cat.to">{{ cat.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="ptlb-footer__pop-title">Popüler Markalar</h3>
          <div class="ptlb-footer__brands-split">
            <ul class="ptlb-footer__col-1">
              <li v-for="brand in FOOTER_POPULAR_BRANDS_15" :key="brand.label">
                <NuxtLink :to="brand.to">{{ brand.label }}</NuxtLink>
              </li>
            </ul>
            <ul class="ptlb-footer__cols-2">
              <li v-for="term in FOOTER_POPULAR_TERMS_29" :key="term.label">
                <NuxtLink :to="term.to">{{ term.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="ptlb-footer__commercial">
      <div class="ptlb-container">
        <div class="ptlb-footer__grid-5">
          <div class="ptlb-footer__col">
            <h4>Kurumsal</h4>
            <ul>
              <li><NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink></li>
              <li><NuxtLink to="/populer-markalar">Markalar</NuxtLink></li>
              <li><NuxtLink to="/kampanyalar">Kampanyalar</NuxtLink></li>
              <li><NuxtLink to="/yuva-arayanlar">Yuva Arayanlar</NuxtLink></li>
              <li><NuxtLink to="/iletisim">İletişim</NuxtLink></li>
            </ul>
          </div>

          <div class="ptlb-footer__col">
            <h4>Pati Kulüp</h4>
            <ul>
              <li><NuxtLink to="/pati-kulup">Blog</NuxtLink></li>
              <li><NuxtLink to="/pati-kulup?tab=qa">Soru Cevap</NuxtLink></li>
              <li><NuxtLink to="/pati-kulup?tab=breeds">Kedi Irkları</NuxtLink></li>
              <li><NuxtLink to="/pati-kulup?tab=breeds">Köpek Irkları</NuxtLink></li>
            </ul>
          </div>

          <div class="ptlb-footer__col">
            <h4>Yardım Merkezi</h4>
            <ul>
              <li><NuxtLink to="/yardim">Sık Sorulan Sorular</NuxtLink></li>
              <li><NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
              <li><NuxtLink to="/iade-kosullari">İade ve Değişim Koşulları</NuxtLink></li>
              <li><NuxtLink to="/gizlilik-politikasi">Gizlilik ve Çerez Politikası</NuxtLink></li>
              <li><NuxtLink to="/iletisim">Destek Talebi</NuxtLink></li>
            </ul>
          </div>

          <div class="ptlb-footer__col">
            <h4>Müşteri Hizmetleri</h4>
            <a href="tel:+908500000000" class="ptlb-footer__phone">0850 000 00 00</a>
            <p class="ptlb-footer__hours">Pazartesi - Cumartesi<br />09:00 - 18:00</p>
            <p class="ptlb-footer__need-help">Yardıma mı ihtiyacınız var?</p>
            <NuxtLink to="/iletisim" class="ptlb-footer__support-btn">
              Destek Talebi Oluştur
            </NuxtLink>
          </div>

          <div class="ptlb-footer__col ptlb-footer__col--apps">
            <h4>Mobil Uygulamalar</h4>
            <div class="ptlb-footer__apps">
              <NuxtLink to="/kampanyalar?tab=uygulama" class="ptlb-footer__app-card">
                <img :src="FOOTER_ASSETS.googlePlay" alt="Google Play" width="24" height="24" />
                <div>
                  <strong>Google Play'den</strong>
                  <small>İNDİREBİLİRSİNİZ</small>
                </div>
              </NuxtLink>
              <NuxtLink to="/kampanyalar?tab=uygulama" class="ptlb-footer__app-card">
                <img :src="FOOTER_ASSETS.appStore" alt="App Store" width="24" height="24" />
                <div>
                  <strong>App Store'dan</strong>
                  <small>İNDİREBİLİRSİNİZ</small>
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>

        <hr class="ptlb-footer__divider" />

        <div class="ptlb-footer__bottom-row">
          <div>
            <h4 class="ptlb-footer__subhead">Ödeme Yöntemleri</h4>
            <div class="ptlb-footer__logo-list">
              <span class="ptlb-logo-card">
                <img :src="FOOTER_ASSETS.visa" alt="VISA" style="width: 52px; height: 20px; object-fit: contain" />
              </span>
              <span class="ptlb-logo-card">
                <img :src="FOOTER_ASSETS.mastercard" alt="Mastercard" style="width: 39px; height: 22px; object-fit: contain" />
              </span>
              <span class="ptlb-logo-card">
                <img :src="FOOTER_ASSETS.troy" alt="Troy" style="width: 45px; height: 20px; object-fit: contain" />
              </span>
            </div>
          </div>

          <div>
            <h4 class="ptlb-footer__subhead">Güvenilir Alışveriş</h4>
            <div class="ptlb-footer__logo-list">
              <span class="ptlb-logo-card ptlb-logo-card--wide" title="Petlebi Güven Damgası">
                <img :src="FOOTER_ASSETS.trGo" alt="Petlebi Güven Damgası" referrerpolicy="no-referrer" style="height: 44px; width: auto" />
              </span>
              <span class="ptlb-logo-card" title="Onaylı Yem Deposu Sertifikası">
                <img :src="FOOTER_ASSETS.yemDeposu" alt="Onaylı Yem Deposu" style="width: 38px; height: 54px; object-fit: contain" />
              </span>
              <span class="ptlb-logo-card" title="Petlebi ETİD Üyeliği">
                <img :src="FOOTER_ASSETS.etid" alt="Petlebi ETİD Üyeliği" referrerpolicy="no-referrer" style="height: 46px; width: auto" />
              </span>
              <span class="ptlb-logo-card" title="Petlebi PETFA Üyeliği">
                <img :src="FOOTER_ASSETS.petfa" alt="Petlebi PETFA Üyeliği" referrerpolicy="no-referrer" style="height: 46px; width: auto" />
              </span>
            </div>
          </div>

          <div>
            <h4 class="ptlb-footer__subhead">Bizi Takip Edin</h4>
            <ul class="ptlb-footer__socials">
              <li>
                <a href="#instagram" aria-label="Instagram" @click.prevent>
                  <span class="ptlb-soc-circle">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                  </span>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#facebook" aria-label="Facebook" @click.prevent>
                  <span class="ptlb-soc-circle">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                  </span>
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href="#x" aria-label="X" @click.prevent>
                  <span class="ptlb-soc-circle">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </span>
                  <span>X</span>
                </a>
              </li>
              <li>
                <a href="#youtube" aria-label="Youtube" @click.prevent>
                  <span class="ptlb-soc-circle">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
                  </span>
                  <span>Youtube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="ptlb-footer__copyright">
      <div class="ptlb-container ptlb-footer__copyright-inner">
        <div class="ptlb-footer__legal-left">
          <p>PETLEBİ E-TİCARET ÖN YÜZ KLONU (Eğitim Amaçlı Dönem Projesi) — Teknokent Mah. Kampüs Cad. No: 10 Nilüfer/Bursa</p>
          <p>0000000000 örnek vergi numarası — Ticari faaliyet yürütülmemektedir.</p>
        </div>
        <div class="ptlb-footer__legal-right">
          <p>2026 © Petlebi Demo Projesi</p>
          <p>Web Programlama Dersi kapsamında sevgiyle geliştirildi. <span class="ptlb-heart">❤</span></p>
        </div>
      </div>
    </section>

    <button
      v-show="showTopBtn"
      type="button"
      class="ptlb-go-top"
      aria-label="Yukarı çık"
      @click="scrollToTop"
    >
      <AppIcon name="chevron-up" :size="18" />
    </button>
  </footer>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
import {
  FOOTER_ASSETS,
  FOOTER_POPULAR_BRANDS_15,
  FOOTER_POPULAR_CATS_45,
  FOOTER_POPULAR_TERMS_29
} from '~/utils/navAndFooter'

const showTopBtn = ref<boolean>(false)

function onScroll(): void {
  showTopBtn.value = window.scrollY > 400
}

function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.ptlb-footer {
  margin-top: 32px;
}
.ptlb-footer__shopping {
  background: var(--ptlb-white);
  padding: 52px 0;
  border-top: 1px solid #e6e6e6;
  border-bottom: 1px solid #e6e6e6;
}
.ptlb-footer__shopping-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.ptlb-pillar {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 274px;
  margin: 0 auto;
}
.ptlb-pillar__icon {
  color: var(--ptlb-primary);
  line-height: 1;
}
.ptlb-pillar__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin: 12px 0 6px;
}
.ptlb-pillar__desc {
  font-size: 13px;
  color: var(--ptlb-dark-gray);
  line-height: 1.5;
}
.ptlb-footer__popular {
  background: var(--ptlb-white);
  padding: 52px 0;
}
.ptlb-footer__popular-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 44px;
}
.ptlb-footer__pop-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 24px;
}
.ptlb-footer__cols-3 {
  columns: 3;
  column-gap: 24px;
}
.ptlb-footer__brands-split {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;
}
.ptlb-footer__cols-2 {
  columns: 2;
  column-gap: 24px;
}
.ptlb-footer__popular li {
  break-inside: avoid;
  margin-bottom: 14px;
}
.ptlb-footer__popular li a {
  font-size: 12px;
  color: var(--ptlb-body-color);
  line-height: 1.4;
}
.ptlb-footer__popular li a:hover {
  text-decoration: underline;
}
.ptlb-footer__commercial {
  background: #f7f7f7;
  padding: 52px 0;
}
.ptlb-footer__grid-5 {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 24px;
}
.ptlb-footer__col h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 20px;
}
.ptlb-footer__col--apps h4 {
  text-align: center;
}
.ptlb-footer__col ul {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ptlb-footer__col li a {
  font-size: 13.5px;
  color: var(--ptlb-body-color);
}
.ptlb-footer__col li a:hover {
  text-decoration: underline;
}
.ptlb-footer__phone {
  display: block;
  font-size: 20px;
  font-weight: 600;
  color: var(--ptlb-primary);
  margin-bottom: 8px;
}
.ptlb-footer__hours {
  font-size: 12.5px;
  color: var(--ptlb-dark-gray);
  line-height: 1.55;
  margin-bottom: 16px;
}
.ptlb-footer__need-help {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 10px;
}
.ptlb-footer__support-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 16px;
  border-radius: 5px;
  background: var(--ptlb-primary);
  color: var(--ptlb-white);
  font-size: 13px;
  font-weight: 600;
}
.ptlb-footer__support-btn:hover {
  background: var(--ptlb-primary-hover);
}
.ptlb-footer__apps {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ptlb-footer__app-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--ptlb-white);
  border: 1px solid #e8e8e8;
  border-radius: 5px;
  padding: 10px 14px;
}
.ptlb-footer__app-card:hover {
  border-color: var(--ptlb-soft-gray);
}
.ptlb-footer__app-card div {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.ptlb-footer__app-card strong {
  font-size: 13px;
  font-weight: 600;
  color: var(--ptlb-body-color);
}
.ptlb-footer__app-card small {
  font-size: 10px;
  color: var(--ptlb-muted);
}
.ptlb-footer__divider {
  border: 0;
  height: 1px;
  background: #e8e8e8;
  margin: 40px 0;
}
.ptlb-footer__bottom-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
}
.ptlb-footer__subhead {
  font-size: 16px;
  font-weight: 600;
  color: var(--ptlb-body-color);
  margin-bottom: 18px;
}
.ptlb-footer__logo-list {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 10px;
}
.ptlb-logo-card {
  min-width: 60px;
  height: 60px;
  padding: 0 8px;
  background: var(--ptlb-white);
  border: 1px solid #e8e8e8;
  border-radius: 3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ptlb-logo-card--wide {
  padding: 0 10px;
}
.ptlb-footer__socials {
  display: flex;
  flex-wrap: nowrap;
  gap: 14px;
}
.ptlb-footer__socials a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ptlb-body-color);
}
.ptlb-soc-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ptlb-white);
  border: 1px solid #e8e8e8;
  color: var(--ptlb-body-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--ptlb-transition-fast);
}
.ptlb-footer__socials a:hover .ptlb-soc-circle {
  border-color: var(--ptlb-body-color);
}
.ptlb-footer__copyright {
  background: #1a1a1a;
  color: #f9f9f9;
  padding: 14px 0;
  font-size: 12px;
  line-height: 1.55;
}
.ptlb-footer__copyright-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.ptlb-footer__legal-right {
  text-align: right;
}
.ptlb-heart {
  color: var(--ptlb-primary);
}
.ptlb-go-top {
  position: fixed;
  right: 18px;
  bottom: 92px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ptlb-white);
  color: var(--ptlb-body-color);
  box-shadow: 0 2px 8px rgba(26, 26, 26, 0.2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-sticky);
}
.ptlb-go-top:hover {
  background: var(--ptlb-light-gray);
}
@media (max-width: 960px) {
  .ptlb-footer__shopping-grid,
  .ptlb-footer__grid-5 {
    grid-template-columns: repeat(2, 1fr);
  }
  .ptlb-footer__popular-grid {
    grid-template-columns: 1fr;
  }
  .ptlb-footer__bottom-row {
    flex-direction: column;
  }
  .ptlb-footer__logo-list,
  .ptlb-footer__socials {
    flex-wrap: wrap;
  }
  .ptlb-footer__cols-3 {
    columns: 2;
  }
}
@media (max-width: 560px) {
  .ptlb-footer__shopping-grid,
  .ptlb-footer__grid-5,
  .ptlb-footer__brands-split {
    grid-template-columns: 1fr;
  }
  .ptlb-footer__legal-right {
    text-align: left;
  }
}
</style>
