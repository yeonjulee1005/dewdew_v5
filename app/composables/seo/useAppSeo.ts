export const useAppSeo = () => {
  const site = useSiteConfig()
  const { t } = useI18n()
  // html lang(ko-KR/en-US) · hreflang(ko-KR/en-US/x-default) · og:locale(:alternate)
  // canonical은 페이지(usePageSeo·블로그)에서 정규화해 직접 지정하므로 i18n이 만든 canonical·og:url은 제외
  const i18nHead = useLocaleHead({ lang: true, seo: true })

  const ogImage = `${site.url}/image/web-app-manifest-512x512.png`

  useHead(() => ({
    htmlAttrs: {
      lang: i18nHead.value.htmlAttrs.lang,
    },
    link: (i18nHead.value.link ?? []).filter(link => link.rel !== 'canonical'),
    meta: (i18nHead.value.meta ?? []).filter(meta => meta.property !== 'og:url'),
    titleTemplate: (title?: string) => {
      return title && !title.includes(t('pageTitle.dewdew'))
        ? `${title} | ${t('pageTitle.dewdew')}`
        : null
    },
  }))

  useSeoMeta({
    charset: 'utf-8',
    formatDetection: 'telephone=no',
    viewport: 'width=device-width, initial-scale=1',
    author: 'Dewdew',
    themeColor: '#6a64c7',
    msapplicationTileColor: '#6a64c7',
    ogType: 'website',
    ogImage,
    // 실제 이미지(512×512) 크기 기준 — 1200×630 전용 이미지 제작 시 summary_large_image로 전환
    ogImageWidth: '512',
    ogImageHeight: '512',
    ogImageType: 'image/png',
    twitterCard: 'summary',
    twitterImage: ogImage,
    twitterSite: '@dewdew',
    twitterCreator: '@dewdew',
  })

  // identity(Person)는 nuxt.config schemaOrg.identity 단일 소스 — 여기서 Organization을 정의하면 #identity를 덮어씀
  useSchemaOrg([
    defineWebSite({
      name: t('pageTitle.dewdew'),
      description: t('seo.index.description'),
      inLanguage: ['ko-KR', 'en-US'],
    }),
  ])
}
