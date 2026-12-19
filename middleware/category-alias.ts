const ROOT_CATEGORY_ALIASES: Record<string, string> = {
  'kedi-petshop-urunleri': '/kedi-urunleri',
  'kopek-petshop-urunleri': '/kopek-urunleri',
  'akvaryum-petshop-urunleri': '/akvaryum-urunleri',
  'kus-petshop-urunleri': '/kus-urunleri',
  'kemirgen-petshop-urunleri': '/kemirgen-urunleri'
}

/**
 * Canlı Petlebi'nin /*-petshop-urunleri URL'lerini standart kanonik kategori rotasına yönlendirir.
 */
export default defineNuxtRouteMiddleware((to) => {
  const slug = String(to.params.categorySlug || '')
  const canonical = ROOT_CATEGORY_ALIASES[slug]
  if (canonical) {
    return navigateTo(canonical, { redirectCode: 301 })
  }
})
