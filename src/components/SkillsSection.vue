<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import { skillGroups } from '../data/profile'
import TechIcon from './TechIcon.vue'

const { t } = useI18n()
const { locale, pick } = useLocale()
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="container">
      <p class="eyebrow reveal">{{ t('nav.skills') }}</p>
      <h2 id="skills-title" class="section__title reveal">{{ t('skills.title') }}</h2>
      <dl class="groups">
        <div v-for="group in skillGroups" :key="group.items[0]" class="group reveal">
          <dt>{{ pick(group.title) }}</dt>
          <dd>
            <ul>
              <li v-for="item in (locale === 'en' && group.itemsEn) || group.items" :key="item">
                <TechIcon v-if="!group.plain" :name="item" />
                {{ item }}
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.groups {
  margin: 0;
  border-top: 1px solid var(--line);
}

.group {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--line);
}

dt {
  font-family: var(--font-display);
  font-size: 1.75rem;
  line-height: 1.1;
}

dd {
  margin: 0;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 1.0625rem;
}

li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

@media (min-width: 60rem) {
  .group {
    grid-template-columns: 1fr 2fr;
    gap: var(--space-6);
  }
}

/* Wide enough for two lines, so the whole list fits on one screen. */
.section__title {
  max-width: 28ch;
}
</style>
