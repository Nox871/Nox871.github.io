<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/** `tabbable` is false while the preview is invisible, so keyboard users do not land on it. */
withDefaults(defineProps<{ tabbable?: boolean }>(), { tabbable: true })

const { t } = useI18n()
const base = import.meta.env.BASE_URL
const file = `${base}assets/guia/guia-pixel-art-threadbare.pdf`
</script>

<template>
  <div class="guide">
    <ul class="guide__pages" :aria-label="t('story.guideAlt')">
      <li v-for="page in [1, 2, 3]" :key="page">
        <img :src="`${base}assets/guia/guia-${page}.webp`" alt="" width="640" height="360" loading="lazy" decoding="async" />
      </li>
    </ul>
    <a class="guide__link" :href="file" target="_blank" rel="noopener" :tabindex="tabbable ? undefined : -1">{{ t('story.guide') }}</a>
  </div>
</template>

<style scoped>
.guide {
  display: grid;
  gap: var(--space-4);
  justify-items: inherit;
  width: min(34rem, 100%);
}

.guide__pages {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.guide__pages img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
  box-shadow: 0 12px 30px -14px rgb(0 0 0 / 0.5);
}

.guide__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding-inline: var(--space-5);
  border-radius: 2rem;
  background: #fff;
  border: 1px solid var(--line);
  color: #0a1c36;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  text-shadow: none;
}

.guide__link:hover {
  text-decoration: underline;
}
</style>
