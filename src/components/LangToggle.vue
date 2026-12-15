<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'

const { t } = useI18n()
const { locale, locales, setLocale } = useLocale()
</script>

<template>
  <div class="lang" role="group" :aria-label="t('toggles.language')">
    <button
      v-for="code in locales"
      :key="code"
      type="button"
      class="lang__button"
      :aria-pressed="locale === code"
      @click="setLocale(code)"
    >
      {{ code.toUpperCase() }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  display: inline-flex;
  padding: 3px;
  border: 1px solid currentColor;
  border-radius: var(--radius-pill);
}

.lang__button {
  min-width: 2.6rem;
  min-height: 2.25rem;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}

.lang__button {
  opacity: 0.6;
}

.lang__button[aria-pressed='true'] {
  opacity: 1;
  box-shadow: inset 0 0 0 1px currentColor;
}
</style>
