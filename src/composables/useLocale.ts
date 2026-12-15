import { computed } from 'vue'
import { i18n, LOCALES, type Locale } from '../i18n'
import type { Localized } from '../data/types'

const STORAGE_KEY = 'portfolio-locale'

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as string[]).includes(value)
}

/** Current language, how to change it, and a helper to read localized content. */
export function useLocale() {
  const locale = computed<Locale>(() => i18n.global.locale.value as Locale)

  function setLocale(next: Locale) {
    i18n.global.locale.value = next
    document.documentElement.lang = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked (private mode). The page keeps working without it.
    }
  }

  /** Runs in the browser only: saved choice first, then the browser language. */
  function initLocale() {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {
      saved = null
    }
    if (isLocale(saved)) {
      setLocale(saved)
      return
    }
    const preferred = navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
    i18n.global.locale.value = preferred
    document.documentElement.lang = preferred
  }

  function pick(text: Localized): string {
    return text[locale.value]
  }

  return { locale, locales: LOCALES, setLocale, initLocale, pick }
}
