# Nuxt SEO·AEO 컨벤션

참고: [Google SEO 기본 가이드](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=ko), [Google AI 최적화 가이드](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=ko), [Nuxt SEO](https://nuxtseo.com/)

## Google 원칙 (요약)

- **필수**: 크롤링·색인 가능, 유용한 콘텐츠, 메타·canonical, 페이지 경험, 의미론적 HTML
- **AI 검색**: 기존 SEO·RAG 기반 — AEO/GEO 해킹(키워드 스팸, 인위적 청킹, 가짜 언급) 금지
- **llms.txt**: Google 기준 필수 아님. HTML 콘텐츠 품질 우선, AI Ready는 보조

## 모듈 매핑

| 모듈 | 역할 | 설정 위치 |
|------|------|-----------|
| `@nuxtjs/robots` | `/robots.txt`, env별 차단 | `nuxt.config.ts` `robots` |
| `@nuxtjs/sitemap` | `/sitemap.xml` | `nuxt.config.ts` `sitemap` |
| `nuxt-seo-utils` | canonical, OG, site 메타 | `site` + `useAppSeo` |
| `nuxt-schema-org` | JSON-LD | `useAppSeo`, 페이지별 |
| `nuxt-ai-ready` | `llms.txt`, `.md` | `nuxt.config.ts` `aiReady` |

## 페이지 정책

- **Index**: `/`, `/ai`, `/threejs`, `/blog/**` (+ 영어판 `/en`, `/en/ai`, `/en/threejs`)
- **Noindex**: `/ai/components` — `definePageMeta({ robots: 'noindex, nofollow' })` + sitemap·robots exclude

## i18n (`strategy: prefix_except_default`)

- 언어별 URL: ko = `/…`(접두어 없음, 기본), en = `/en/…` — 기존 한국어 URL은 바꾸지 않는다
- `locales[].language`(`ko-KR`·`en-US`) + `i18n.baseUrl` 필수 — html lang·hreflang·og:locale이 여기서 나온다
- head: `useAppSeo`의 `useLocaleHead({ lang: true, seo: true })` → html lang·hreflang(x-default=ko)·og:locale. canonical은 페이지가 정규화해 직접 지정(i18n canonical·og:url 제외)
- **번역 없는 페이지는 영어판을 만들지 않는다** — 블로그는 `defineI18nRoute({ locales: ['ko'] })` (`/en/blog` 404, hreflang 없음)
- 내부 링크는 `useLocalePath()` 경유. 블로그 링크는 `localePath('/blog', 'ko')`
- **브라우저 언어 자동 리디렉션 금지** (`detectBrowserLanguage: false`) — JS를 렌더링하는 Googlebot(en-US)이 `/` → `/en`으로 이동해 한국어판이 색인에서 빠질 수 있음
- sitemap: `sitemaps: false`로 단일 `/sitemap.xml` 유지(ko·en `xhtml:link` alternate 자동)
- hreflang은 `ko-KR`·`en-US`·`x-default`만(2자 코드 제외), 루트는 canonical과 같게 `/`로 끝냄. `og:locale:alternate`는 실제 언어판이 있는 언어만 — `useAppSeo`에서 정리

## robots · JSON-LD

- 검색·인용 봇은 `*`로 허용. **학습 봇은 차단**(2026-12-03 결정) — `robots.groups`에 GPTBot·ClaudeBot·Google-Extended·Applebot-Extended·CCBot·meta-externalagent·Bytespider `Disallow: /`
- 화면에 없는 내용을 JSON-LD에 넣지 않는다 — FAQPage 사용 안 함(구 `useSchemaFaq` 삭제)
- WebSite `@id`는 `/#website` 하나로 고정, WebPage `isPartOf`도 이를 가리킴

## 앱 WebView 분기

```
SEO 메타 / Schema / Sitemap / Robots / AI Ready → 항상 적용
AdSense / 광고 메타                         → !isApp (APP_Monitors UA)
useAppSeo에서 window / isPwa 사용          → 금지 (SSR)
```

## 구현 규칙

- canonical·OG URL: `useSiteConfig().url` + `route.path` (절대 URL)
- `charset`: `utf-8` (utf-16 금지)
- `public/_robots.txt` 사용 금지 — `@nuxtjs/robots` 단일 소스
- 페이지 SEO: `i18n/locales` `seo.*` + `usePageSeo()` 또는 `definePageMeta`
- i18n 키 `ko.json` / `en.json` 동시 반영

## 검증 체크리스트

1. `bun run build` 성공
2. `/robots.txt`, `/sitemap.xml`, `/llms.txt` 응답 확인
3. `/ai/components`·`/en/ai/components` noindex, sitemap 미포함 / `/en/*` hreflang 상호 참조
4. `bunx nuxi typecheck` + `bun run lint`

## 커맨드

- `/seo-audit` — 감사만
- `/seo-page` — 페이지 단위
- `/seo-config` — 전역 설정
- `/seo-apply` — 일괄 적용

Skill: `.claude/skills/seo-optimizer/SKILL.md`
