export const useAppSeo = () => {
  const site = useSiteConfig()
  const { t } = useI18n()
  // html lang(ko-KR/en-US) · hreflang(ko-KR/en-US/x-default) · og:locale(:alternate)
  // canonical은 페이지(usePageSeo·블로그)에서 정규화해 직접 지정하므로 i18n이 만든 canonical·og:url은 제외
  const i18nHead = useLocaleHead({ lang: true, seo: true })

  const ogImage = `${site.url}/image/web-app-manifest-512x512.png`

  // hreflang: 지역 포함 코드(ko-KR·en-US)와 x-default만 남김(ko·en 중복 제거), 루트는 canonical과 같게 끝 슬래시
  const alternateLinks = computed(() => (i18nHead.value.link ?? [])
    .filter(link => link.rel !== 'canonical')
    .filter(link => !link.hreflang || link.hreflang === 'x-default' || link.hreflang.includes('-'))
    .map(link => (link.href === site.url ? { ...link, href: `${site.url}/` } : link)))

  // og:locale:alternate는 실제 언어판(hreflang)이 있는 언어만 — 한국어 전용 블로그에 en_US가 붙지 않게
  const localeMeta = computed(() => {
    const available = new Set(alternateLinks.value
      .map(link => link.hreflang?.replace('-', '_'))
      .filter(Boolean))
    return (i18nHead.value.meta ?? [])
      .filter(meta => meta.property !== 'og:url')
      .filter(meta => meta.property !== 'og:locale:alternate' || available.has(String(meta.content)))
  })

  useHead(() => ({
    htmlAttrs: {
      lang: i18nHead.value.htmlAttrs.lang,
    },
    link: alternateLinks.value,
    meta: localeMeta.value,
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
  // WebSite는 언어와 무관하게 하나(/#website) — /en 페이지의 isPartOf가 없는 /en#website를 가리키지 않게 고정
  const websiteId = `${site.url}/#website`
  useSchemaOrg([
    defineWebPage({
      isPartOf: { '@id': websiteId },
    }),
    defineWebSite({
      '@id': websiteId,
      'name': t('pageTitle.dewdew'),
      'description': t('seo.index.description'),
      'inLanguage': ['ko-KR', 'en-US'],
    }),
  ])
}
