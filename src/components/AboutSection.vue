<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import { aboutFacts } from '../data/profile'
import RotatingLine from './RotatingLine.vue'

const { t } = useI18n()
const { pick } = useLocale()

// One line icon per fact, in the same order as the list: studies, mentoring, languages, city.
const icons = [
  'M2 9l10-5 10 5-10 5L2 9Zm4 2v5c0 1.5 2.700 3 6 3s6-1.500 6-3v-5m4-2v6',
  'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm10 8.5v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.65a3.5 3.5 0 0 1 0 6.7',
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z',
  'M12 21s-7-6.2-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
]
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="container about">
      <div class="about__head reveal">
        <p class="eyebrow">{{ t('nav.about') }}</p>
        <h2 id="about-title" class="visually-hidden">{{ t('about.title') }}</h2>
        <RotatingLine />
      </div>
      <ol class="about__list">
        <li v-for="(item, index) in aboutFacts" :key="index" class="reveal">
          <span class="about__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path :d="icons[index] ?? icons[0]" />
            </svg>
          </span>
          <p><strong>{{ pick(item.label) }}</strong>{{ pick(item.text) }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* This part owns the whole screen, like each step of the descent. */
#about {
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding-block: calc(var(--header-height) + var(--space-4)) var(--space-5);
}

.about {
  display: grid;
  gap: var(--space-8);
}

.about__list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.about__list li {
  display: grid;
  grid-template-columns: 2.75rem 1fr;
  align-items: start;
  gap: var(--space-5);
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--line);
}

.about__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--accent);
}

.about__list p {
  max-width: 46rem;
  font-size: 1.125rem;
}

.about__list strong {
  display: block;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 600;
}

@media (max-width: 59.99rem) {
  .about {
    gap: var(--space-4);
  }

  /* The header already says the name, and the phrase has to leave room for the list. */
  .about :deep(.line__name) {
    display: none;
  }

  .about :deep(.line__stage) {
    font-size: 2.125rem;
  }

  .about :deep(.line__phrase) {
    max-width: none;
  }

  .about__head :deep(.eyebrow) {
    margin-bottom: var(--space-3);
  }

  .about__list li {
    grid-template-columns: 2.25rem 1fr;
    gap: var(--space-4);
    padding-block: var(--space-3);
  }

  .about__icon {
    width: 2.25rem;
    height: 2.25rem;
  }

  .about__list p {
    font-size: 0.9375rem;
    line-height: 1.45;
  }
}

/* Wide screens: the phrase takes the whole line and the highlights sit two by two under it. */
@media (min-width: 60rem) {
  .about {
    gap: var(--space-7);
  }

  .about :deep(.line__stage) {
    min-height: 1.1em;
    font-size: clamp(3rem, 5.2vw, 5.25rem);
  }

  .about :deep(.line__phrase) {
    max-width: none;
  }

  .about__list {
    grid-template-columns: 1fr 1fr;
    column-gap: var(--space-7);
    border-top: 0;
  }

  .about__list li {
    padding-block: var(--space-6);
    border-bottom: 0;
    border-top: 1px solid var(--line);
  }

  .about__list p {
    font-size: 1.25rem;
  }
}
</style>
