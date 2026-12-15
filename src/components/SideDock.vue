<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Line icons on a 24 x 24 grid, one per section.
const items = [
  { id: 'top', key: 'nav.home', path: 'M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5' },
  { id: 'projects', key: 'nav.projects', path: 'M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-12Z' },
  { id: 'about', key: 'nav.about', path: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8.5a7 7 0 0 1 14 0' },
  { id: 'timeline', key: 'nav.timeline', path: 'M6 3.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Zm0 12.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5ZM6 8v8M12 5.75h8M12 12h5M12 18.25h8' },
  { id: 'skills', key: 'nav.skills', path: 'm8 8-4 4 4 4m8-8 4 4-4 4m-2.5-11-3 14' },
  { id: 'contact', key: 'nav.contact', path: 'M3.5 6.5h17v11h-17v-11Zm0 .5L12 13l8.5-6' },
]

const active = ref('top')
let observer: IntersectionObserver | null = null

onMounted(() => {
  // A section counts as the current one while it crosses the middle of the screen.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  for (const item of items) {
    const section = document.getElementById(item.id)
    if (section) observer.observe(section)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="dock" :aria-label="t('nav.menu')">
    <a
      v-for="item in items"
      :key="item.id"
      class="dock__item"
      :class="{ 'is-active': active === item.id }"
      :href="`#${item.id}`"
      :aria-current="active === item.id ? 'location' : undefined"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path :d="item.path" />
      </svg>
      <span class="dock__label">{{ t(item.key) }}</span>
    </a>
  </nav>
</template>

<style scoped>
/* Only on wide screens; below that the header menu does the same job. */
.dock {
  position: fixed;
  inset: 50% auto auto var(--space-5);
  z-index: 40;
  display: none;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-2);
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  background: var(--surface);
  transform: translateY(-50%);
}

.dock__item {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  color: var(--text-muted);
  text-decoration: none;
  transition:
    color var(--motion-fast) ease,
    background-color var(--motion-fast) ease;
}

.dock__item:hover,
.dock__item:focus-visible {
  color: var(--text);
  background: var(--surface-alt);
}

.dock__item.is-active {
  color: var(--accent-contrast);
  background: var(--accent);
}

/* The name of the section appears next to the icon. */
.dock__label {
  position: absolute;
  left: calc(100% + var(--space-3));
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--line);
  border-radius: var(--radius-s);
  background: var(--surface);
  color: var(--text);
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-4px);
  pointer-events: none;
  transition:
    opacity var(--motion-fast) var(--ease-out),
    transform var(--motion-fast) var(--ease-out);
}

.dock__item:hover .dock__label,
.dock__item:focus-visible .dock__label {
  opacity: 1;
  transform: none;
}

@media (min-width: 1340px) {
  .dock {
    display: flex;
  }
}
</style>
