type SchemaFaqItem = {
  name: string
  acceptedAnswer: {
    text: string
  }
}

type SchemaFaqOptions = {
  mainEntity: SchemaFaqItem[]
}

/** nuxt-aeo useSchemaFaq 호환 — nuxt-schema-org FAQPage로 매핑 */
export const useSchemaFaq = (options: SchemaFaqOptions) => {
  useSchemaOrg([
    defineWebPage({
      '@type': 'FAQPage',
    }),
    ...options.mainEntity.map(item =>
      defineQuestion({
        name: item.name,
        acceptedAnswer: item.acceptedAnswer.text,
        // FAQ 문구는 영문 고정 — 페이지 locale(ko)과 무관하게 실제 언어 표기
        inLanguage: 'en',
      }),
    ),
  ])
}
