<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import { timeline, type TimelineKind } from '../data/timeline'

const { t } = useI18n()
const { pick } = useLocale()

// Simple line icons, one per kind of entry (24 x 24 grid).
const kindPaths: Record<TimelineKind, string> = {
  education: 'm2 9 10-5 10 5-10 5L2 9Zm5 3v5c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-5',
  work: 'M3 8h18v11H3V8Zm6 0V5h6v3M3 13h18',
  community: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm10 8.5v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.65a3.5 3.5 0 0 1 0 6.7',
  project: 'M6 12h4m-2-2v4m7-1h.01M18 11h.01M17.3 5H6.7A4.7 4.7 0 0 0 2 9.7v3.6A4.7 4.7 0 0 0 6.7 18c1.4 0 2.2-.8 3-1.7l.6-.8h3.4l.6.8c.8.9 1.6 1.7 3 1.7a4.7 4.7 0 0 0 4.7-4.7V9.7A4.7 4.7 0 0 0 17.3 5Z',
}

const list = ref<HTMLElement | null>(null)
const reached = ref(new Set<string>())

let frame = 0

/** The line runs from the first node to the last one and fills as the reader goes down. */
function updateFill() {
  frame = 0
  const element = list.value
  if (!element) return

  const entries = [...element.querySelectorAll<HTMLElement>('[data-id]')]
  const centres = entries.map((entry) => {
    const node = entry.querySelector<HTMLElement>('.entry__node')!
    // Layout offsets ignore the reveal animation, which moves entries while they appear.
    return { id: entry.dataset.id ?? '', y: entry.offsetTop + node.offsetTop + node.offsetHeight / 2 }
  })
  const first = centres[0]!.y
  const last = centres[centres.length - 1]!.y

  const rect = element.getBoundingClientRect()
  // Once the end of the list is on screen there is nothing left to scroll to: it is all reached.
  const trigger = rect.bottom <= window.innerHeight ? rect.height : window.innerHeight * 0.6 - rect.top

  element.style.setProperty('--line-start', `${first}px`)
  element.style.setProperty('--line-length', `${last - first}px`)
  element.style.setProperty('--fill', String(Math.min(Math.max((trigger - first) / (last - first), 0), 1)))
  reached.value = new Set(centres.filter((centre) => centre.y <= trigger + 1).map((centre) => centre.id))
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(updateFill)
}

let resized: ResizeObserver | null = null

onMounted(() => {
  const element = list.value
  if (!element) return

  // Fonts and language change the height of the entries.
  resized = new ResizeObserver(schedule)
  resized.observe(element)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})

onBeforeUnmount(() => {
  resized?.disconnect()
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <section id="timeline" class="section" aria-labelledby="timeline-title">
    <div class="container">
      <p class="eyebrow reveal">{{ t('nav.timeline') }}</p>
      <h2 id="timeline-title" class="section__title reveal">{{ t('timeline.title') }}</h2>

      <ol ref="list" class="timeline">
        <li
          v-for="(entry, position) in timeline"
          :key="entry.id"
          class="entry reveal"
          :data-id="entry.id"
          :data-reached="reached.has(entry.id)"
        >
          <!-- The year is shown once per run of entries; the period below keeps it for every one. -->
          <p class="entry__year" :aria-hidden="position > 0 && timeline[position - 1]?.year === entry.year">
            {{ position > 0 && timeline[position - 1]?.year === entry.year ? '' : entry.year }}
          </p>
          <span class="entry__node" aria-hidden="true"></span>
          <div class="entry__body">
            <p class="entry__kind">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path :d="kindPaths[entry.kind]" />
              </svg>
              {{ t(`timeline.kinds.${entry.kind}`) }} · {{ pick(entry.period) }}
            </p>
            <h3 class="entry__title">{{ pick(entry.title) }}</h3>
            <p class="entry__place">{{ entry.place }}</p>
            <p class="entry__detail">{{ pick(entry.detail) }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  --fill: 0;
  --title-size: clamp(1.7rem, 3vw, 2.3rem);
  /* Distance from the top of an entry to the middle of its title. */
  --title-middle: calc(1.375rem + var(--space-2) + var(--title-size) * 0.6);
  --node-size: 1.25rem;
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* The grey track and the accent line that is drawn over it as you scroll. */
.timeline::before,
.timeline::after {
  content: '';
  position: absolute;
  top: var(--line-start, 0);
  height: var(--line-length, 0);
  left: calc(0.75rem - 2px);
  width: 4px;
}

.timeline::before {
  background: var(--line);
}

.timeline::after {
  background: var(--accent);
  transform-origin: top;
  transform: scaleY(var(--fill));
}

.entry {
  position: relative;
  display: grid;
  grid-template-columns: 1.5rem 1fr;
  column-gap: var(--space-5);
  padding-bottom: var(--space-7);
}

.entry:last-child {
  padding-bottom: 0;
}

.entry__year {
  grid-column: 2;
  grid-row: 1;
  margin-bottom: var(--space-2);
  font-family: var(--font-display);
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  line-height: 1;
  color: var(--text-muted);
  transition: color var(--motion-base) ease;
}

.entry__node {
  grid-column: 1;
  grid-row: 2;
  margin-top: calc(var(--title-middle) - var(--node-size) / 2);
  position: relative;
  z-index: 1;
  align-self: start;
  justify-self: center;
  width: var(--node-size);
  height: var(--node-size);
  border: 2px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  transition:
    border-color var(--motion-base) ease,
    background-color var(--motion-base) ease;
}

.entry[data-reached='true'] .entry__node {
  border-color: var(--accent);
  background: var(--accent);
}

.entry[data-reached='true'] .entry__year {
  color: var(--text);
}

.entry__body {
  grid-column: 2;
  grid-row: 2;
  display: grid;
  align-content: start;
  gap: var(--space-2);
  max-width: 40rem;
}

.entry__kind {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--accent);
}

.entry__title {
  font-size: var(--title-size);
  line-height: 1.2;
}

.entry__place {
  font-size: 0.9375rem;
  font-weight: 500;
}

.entry__detail {
  color: var(--text-muted);
}

@media (min-width: 60rem) {
  .timeline::before,
  .timeline::after {
    left: calc(10.25rem - 2px);
  }

  .entry {
    grid-template-columns: 8rem 1.5rem 1fr;
  }

  .entry__year {
    --year-size: clamp(2.6rem, 6vw, 4.2rem);
    grid-column: 1;
    margin: calc(var(--title-middle) - var(--year-size) / 2) 0 0;
    text-align: right;
  }

  .entry__node {
    grid-column: 2;
    grid-row: 1;
  }

  .entry__body {
    grid-column: 3;
    grid-row: 1;
  }
}
</style>
