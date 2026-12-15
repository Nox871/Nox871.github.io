<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import { profile } from '../data/profile'
import LangToggle from './LangToggle.vue'
import ThemeToggle from './ThemeToggle.vue'

const { t } = useI18n()
const { pick } = useLocale()
const cvUrl = computed(() => `${import.meta.env.BASE_URL}${pick(profile.cv)}`)

const links = [
  { id: 'projects', key: 'nav.projects' },
  { id: 'about', key: 'nav.about' },
  { id: 'timeline', key: 'nav.timeline' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'contact', key: 'nav.contact' },
]

// Over the sky the header is transparent; after the descent it gets its own background.
const solid = ref(false)
const open = ref(false)

function onScroll() {
  solid.value = window.scrollY > window.innerHeight * 2.4
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'is-solid': solid || open }">
    <div class="header__inner">
      <a class="header__brand" href="#top" aria-label="Andrés Díaz">Andrés Díaz</a>
      <nav id="main-nav" class="header__nav" :class="{ 'is-open': open }" :aria-label="t('nav.menu')">
        <a v-for="link in links" :key="link.id" :href="`#${link.id}`" @click="open = false">{{ t(link.key) }}</a>
      </nav>
      <div class="header__tools">
        <a class="header__cv" :href="cvUrl" download :aria-label="t('hero.cvTitle')" :title="t('hero.cvTitle')">CV</a>
        <LangToggle />
        <ThemeToggle />
        <button
          type="button"
          class="header__menu"
          :aria-expanded="open"
          aria-controls="main-nav"
          :aria-label="t('nav.menu')"
          @click="open = !open"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  color: var(--scene-text);
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--motion-base) ease,
    color var(--motion-base) ease,
    border-color var(--motion-base) ease;
}

.header.is-solid {
  background: var(--surface);
  color: var(--text);
  border-bottom-color: var(--line);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: var(--header-height);
  width: min(100% - 2 * var(--space-5), var(--content-width));
  margin-inline: auto;
}

.header__brand {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}

.header__nav {
  display: flex;
  gap: var(--space-6);
}

.header__nav a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  opacity: 0.85;
}

.header__nav a:hover {
  opacity: 1;
  text-decoration: underline;
  text-underline-offset: 6px;
}

.header__tools {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.header__menu {
  display: none;
  place-content: center;
  gap: 6px;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid currentColor;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.header__menu span {
  display: block;
  width: 1.1rem;
  height: 2px;
  background: currentColor;
  transition: transform var(--motion-base) var(--ease-out);
}

.header__menu[aria-expanded='true'] span:first-child {
  transform: translateY(4px) rotate(45deg);
}

.header__menu[aria-expanded='true'] span:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

/* From this width the side dock replaces the links. */
@media (min-width: 1340px) {
  .header__nav {
    display: none;
  }
}

@media (max-width: 760px) {
  .header__inner {
    gap: var(--space-2);
    width: min(100% - 2 * var(--space-4), var(--content-width));
  }

  .header__brand {
    font-size: 1.25rem;
  }

  .header__menu {
    display: grid;
  }

  .header__nav {
    position: absolute;
    inset: var(--header-height) 0 auto;
    flex-direction: column;
    gap: 0;
    padding: var(--space-3) var(--space-5) var(--space-5);
    background: var(--surface);
    color: var(--text);
    border-bottom: 1px solid var(--line);
    visibility: hidden;
    opacity: 0;
    transform: translateY(-8px);
    transition:
      opacity var(--motion-base) var(--ease-out),
      transform var(--motion-base) var(--ease-out),
      visibility var(--motion-base);
  }

  .header__nav.is-open {
    visibility: visible;
    opacity: 1;
    transform: none;
  }

  .header__nav a {
    min-height: 3rem;
    font-size: 1.125rem;
  }
}

/* The resume is always one click away, whatever part of the page is on screen. */
.header__cv {
  display: grid;
  place-items: center;
  min-width: 2.75rem;
  height: 2.75rem;
  padding-inline: var(--space-3);
  border: 1px solid currentColor;
  border-radius: 999px;
  color: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
}

.header__cv:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--surface);
}
</style>
