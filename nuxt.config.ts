import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { useNuxt } from 'nuxt/kit'

export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: false },

  modules: ['@pinia/nuxt'],

  hooks: {
    'build:before': async () => {
      const nuxt = useNuxt()
      const appCfg = nuxt.options.runtimeConfig.app as { buildId?: string } | undefined
      const buildId = String(appCfg?.buildId || nuxt.options.buildId || 'dev')
      const metaDir = join(nuxt.options.buildDir, 'manifest', 'meta')
      await mkdir(metaDir, { recursive: true })
      const now = Date.now()
      for (const id of new Set([buildId, 'dev'])) {
        const target = join(metaDir, `${id}.json`)
        if (!existsSync(target)) {
          await writeFile(target, JSON.stringify({ id, timestamp: now, prerendered: [] }), 'utf8')
        }
      }
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  },

  css: ['~/assets/styles/tokens.css', '~/assets/styles/base.css'],

  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false }
  ],

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: "Petlebi.com | Türkiye'nin Online Petshop'u",
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "Kedi maması, köpek maması, kedi kumu, akvaryum, kuş ve kemirgen ürünleri %100 orijinal ürün garantisi ve hızlı kargo ile Petlebi.com'da!"
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
        }
      ]
    }
  },

  routeRules: {
    // SSR sayfaları (6+ rota: SEO ve ilk yükleme hızı kritik dinamik katalog & vitrin sayfaları)
    '/': { ssr: true },
    '/arama': { ssr: true },
    '/cok-satanlar': { ssr: true },
    '/urun/**': { ssr: true },
    '/marka/**': { ssr: true },
    '/populer-markalar': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/pati-kulup': { ssr: true },
    '/yuva-arayanlar': { ssr: true },

    // SSG / Statik HTML sayfaları (6 rota: nadiren değişen kurumsal & bilgilendirme sayfaları)
    '/hakkimizda': { prerender: true },
    '/yardim': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },

    // CSR sayfaları (ssr: false - kullanıcıya özel kimlik, sepet, ödeme ve hesap sayfaları)
    '/sepet': { ssr: false },
    '/alisveris/**': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onayi/**': { ssr: false },
    '/giris': { ssr: false },
    '/giris-yap': { ssr: false },
    '/uye-ol': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/favorilerim': { ssr: false }
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/hakkimizda',
        '/yardim',
        '/iletisim',
        '/gizlilik-politikasi',
        '/iade-kosullari',
        '/kullanim-kosullari'
      ]
    }
  }
})
