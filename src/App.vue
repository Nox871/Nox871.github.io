<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, nextTick, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import AppFooter from './components/AppFooter.vue'
import BackToTop from './components/BackToTop.vue'
import { useLocale } from './composables/useLocale'
import { useTheme } from './composables/useTheme'

const { t } = useI18n()
const { locale, initLocale } = useLocale()
const { initTheme } = useTheme()
const route = useRoute()

onMounted(() => {
  initLocale()
  initTheme()
  revealOnScroll()
})

// Coming back from a story page builds the home page again, so its blocks need observing again.
watch(
  () => route.path,
  () => nextTick(revealOnScroll),
)

/** Blocks marked .reveal fade up the first time they enter the screen. */
function revealOnScroll() {
  const items = document.querySelectorAll('.reveal:not(.is-in)')
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  items.forEach((item) => observer.observe(item))
}

useHead({
  htmlAttrs: { lang: computed(() => locale.value) },
  title: computed(() => t('meta.title')),
  meta: [{ name: 'description', content: computed(() => t('meta.description')) }],
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
  <RouterView :key="route.path" />
  <AppFooter />
  <BackToTop />
</template>
