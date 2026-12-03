<script setup lang="ts">
const { idle, reset } = useIdle(60 * 1000)
const localePath = useLocalePath()
usePageSeo('index')

definePageMeta({
  layout: 'center',
})

useSchemaFaq({
  mainEntity: [
    {
      name: 'What is Dewdew Dev?',
      acceptedAnswer: {
        text: 'Dewdew Dev is a website of Software Engineer Yeonju Lee. I am interested in frontend development (Nuxt4) and have contributed to the Nuxt4 framework ecosystem.',
      },
    },
    {
      name: 'What made of this website?',
      acceptedAnswer: {
        text: 'This website is made of Nuxt4, Tailwind CSS, and TypeScript. And it is hosted on Vercel.',
      },
    },
    {
      name: 'Who is Yeonju Lee?',
      acceptedAnswer: {
        text: 'Yeonju Lee is a Software Engineer who is interested in frontend development (Nuxt4) and has contributed to the Nuxt4 framework ecosystem.',
      },
    },
  ],
})

watch(idle, (idleValue) => {
  if (idleValue) {
    navigateTo(localePath('/ai'))
    reset()
  }
})
</script>

<template>
  <div class="w-full h-dvh flex flex-col items-center justify-center gap-y-5">
    <!-- 인트로 문구는 SSR로 바로 그려 FCP·LCP를 앞당기고, 애니메이션만 마운트 후 시작 -->
    <IntroTypeTitle />
    <IntroTransitionMessage />
    <IntroController />
    <!-- 화면에는 노출하지 않는 사이트 소개 + 주요 페이지 링크 (SSR) — 크롤러·AI 검색·스크린리더용 -->
    <section
      class="sr-only"
      aria-labelledby="home-summary-title"
    >
      <h2 id="home-summary-title">
        {{ $t('seo.index.summaryTitle') }}
      </h2>
      <p>{{ $t('seo.index.summary') }}</p>
      <nav>
        <ul>
          <li>
            <NuxtLink :to="localePath('/ai')">
              {{ $t('seo.index.linkAi') }}
            </NuxtLink>
          </li>
          <li>
            <!-- 블로그는 한국어만 있으므로 언어와 무관하게 /blog -->
            <NuxtLink :to="localePath('/blog', 'ko')">
              {{ $t('seo.index.linkBlog') }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </section>
  </div>
</template>
