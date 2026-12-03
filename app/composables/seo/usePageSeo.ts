export type SeoPageKey = 'index' | 'ai' | 'aiComponents' | 'threejs' | 'blog'

export const usePageSeo = (page: SeoPageKey) => {
  const site = useSiteConfig()
  const route = useRoute()
  const { t } = useI18n()

  const title = t(`seo.${page}.title`)
  const description = t(`seo.${page}.description`)
  // 대소문자·trailing slash 변형(/AI, /blog/)이 각자 canonical을 갖지 않도록 정규화
  const path = route.path.toLowerCase().replace(/\/+$/, '') || '/'
  const pageUrl = `${site.url}${path}`

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: pageUrl,
    twitterTitle: title,
    twitterDescription: description,
  })

  // hreflang은 useAppSeo(useLocaleHead)가 언어판별로 생성
  useHead({
    link: [{ rel: 'canonical', href: pageUrl }],
  })
}
