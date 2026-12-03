<script setup lang="ts">
import { track } from '@vercel/analytics'

const route = useRoute()
const localePath = useLocalePath()
const routeBaseName = useRouteBaseName()
const { isDesktopOrTablet, isMobileOrTablet } = useDevice()
const { t } = useI18n()

const slideoverTrigger = ref(false)
const slideoverTitle = computed(() => t('menu.title'))

const handlePagination = (path: string, external: boolean = false) => {
  external
    ? navigateTo(path, { external: true, open: { target: '_blank' } })
    // 블로그는 한국어만 있으므로 ko 경로로 이동, 나머지는 현재 언어 경로로
    : navigateTo(path.startsWith('/blog') ? localePath(path, 'ko') : localePath(path))

  track('page_view', { path })

  slideoverTrigger.value = false
}
</script>

<template>
  <div
    class="relative w-dvw xl:w-[1024px] flex flex-col"
    :class="routeBaseName(route) === 'ai' ? 'h-screen' : 'min-h-screen'"
  >
    <header class="h-20 flex items-center justify-between gap-x-4 px-4 shrink-0">
      <NuxtImg
        class="cursor-pointer rounded-full ring-2 ring-amber-500 hover:ring-amber-500/50 transition-all duration-200 ease-in-out m-1.5"
        provider="supabase"
        src="/assets/logo/dewdew_v4_logo.webp"
        format="webp"
        densities="x1 x2"
        :width="48"
        :height="48"
        loading="eager"
        :quality="80"
        :alt="t('texts.logo')"
        @click="navigateTo(localePath('/ai'))"
      />
      <div class="flex-auto" />
      <AForecast v-if="isDesktopOrTablet" />
      <APresence v-if="isDesktopOrTablet" />
      <DdSeparator
        v-if="isDesktopOrTablet"
        orientation="vertical"
        class="h-6"
        :ui="{
          border: 'border-amber-500',
        }"
      />
      <nav aria-label="메인 네비게이션">
        <DdSlideover
          v-model:open="slideoverTrigger"
          :overlay="false"
          :close="false"
          :title="$t('menu.title')"
          :aria-label="slideoverTitle"
          aria-labelledby="slideover-title"
          :ui="{
            header: 'h-20 flex items-center',
            close: 'top-6 right-6',
          }"
        >
          <ATooltipButton
            button-variant="ghost"
            use-leading
            use-icon
            icon-lead-name="i-lucide-menu"
            :tooltip-text="$t('menu.openMenu')"
            :aria-label="$t('menu.openMenu')"
          />
          <template #title>
            <h2
              id="slideover-title"
              class="sr-only"
            >
              {{ $t('menu.title') }}
            </h2>
          </template>
          <template #header>
            <div class="w-full flex items-center justify-end">
              <ATooltipButton
                button-variant="ghost"
                use-leading
                use-icon
                icon-lead-name="i-lucide-x"
                :tooltip-text="$t('menu.closeMenu')"
                :aria-label="$t('menu.closeMenu')"
                @click="slideoverTrigger = false"
              />
            </div>
          </template>
          <template #body>
            <div class="h-full flex flex-col space-y-4">
              <AForecast
                v-if="isMobileOrTablet"
                class="my-4"
              />
              <APresence
                v-if="isMobileOrTablet"
                class="w-fit mb-3"
              />
              <DdSeparator v-if="isMobileOrTablet" />
              <div class="space-y-2">
                <ATooltipButton
                  custom-class="w-full cursor-pointer"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-home"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.home')"
                  @click:button="handlePagination('/', false)"
                />
                <ATooltipButton
                  custom-class="w-full cursor-pointer"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-bot"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.ai')"
                  @click:button="handlePagination('/ai', false)"
                />
                <ATooltipButton
                  custom-class="w-full cursor-pointer"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-shapes"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.aiComponents')"
                  @click:button="handlePagination('/ai/components', false)"
                />
                <ATooltipButton
                  custom-class="w-full cursor-pointer"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-origami"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.threejs')"
                  @click:button="handlePagination('/threejs', false)"
                />
                <ATooltipButton
                  custom-class="w-full cursor-pointer"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-book-open"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.blog')"
                  @click:button="handlePagination('/blog', false)"
                />
                <ATooltipButton
                  custom-class="w-full cursor-pointer mb-2"
                  use-leading
                  use-icon
                  icon-lead-name="i-lucide-chess-knight"
                  icon-lead-class="w-6 h-6"
                  button-size="xl"
                  button-variant="ghost"
                  button-color="neutral"
                  button-label-class="text-xl font-bold truncate"
                  :button-text="$t('menu.world')"
                  @click:button="handlePagination('https://www.dewdew.world', true)"
                />
              </div>
              <DdSeparator />
              <div class="flex items-center gap-x-2">
                <AThemeChange
                  custom-class="gap-0"
                  icon-lead-class="w-8 h-8"
                  button-variant="ghost"
                  :aria-label="$t('menu.changeTheme')"
                />
                <ALanguageChange
                  custom-class="gap-0"
                  icon-lead-class="w-8 h-8"
                  :aria-label="$t('menu.changeLanguage')"
                />
              </div>
            </div>
          </template>
        </DdSlideover>
      </nav>
    </header>
    <main class="flex-1 flex flex-col">
      <slot />
    </main>
    <AFooterGroup />
  </div>
</template>
