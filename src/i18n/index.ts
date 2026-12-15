import { createI18n } from 'vue-i18n'
import { en } from './en'
import { es } from './es'

export type Locale = 'es' | 'en'

export const LOCALES: Locale[] = ['es', 'en']

export const i18n = createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'es',
  messages: { es, en },
})
