<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import type { ProjectImage } from '../data/types'

const props = defineProps<{ steps: ProjectImage[] }>()

/** How long each screen stays before the demo moves to the next one. */
const STEP_MS = 4500

const { t } = useI18n()
const { pick } = useLocale()
const base = import.meta.env.BASE_URL

const current = ref(0)
const playing = ref(true)
const visible = ref(false)
const held = ref(false)
const root = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | undefined

// The bar below the active step is the timer: it fills in STEP_MS and, when it ends, the demo moves on.
// It stops while the demo is off-screen, hovered or focused, or paused by the visitor.
const running = computed(() => playing.value && visible.value && !held.value)

function select(index: number) {
  current.value = index
}

function next() {
  current.value = (current.value + 1) % props.steps.length
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) playing.value = false
  if (!root.value) return
  observer = new IntersectionObserver(([entry]) => (visible.value = entry.isIntersecting), { threshold: 0.4 })
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="root"
    class="demo"
    role="group"
    :aria-label="t('projects.demo')"
    @pointerenter="held = true"
    @pointerleave="held = false"
    @focusin="held = true"
    @focusout="held = false"
  >
    <div class="demo__phone">
      <img
        v-for="(step, i) in steps"
        :key="step.src"
        class="demo__shot"
        :class="{ 'is-on': i === current }"
        :src="`${base}${step.src}`"
        :alt="i === current ? pick(step.alt) : ''"
        width="600"
        height="1333"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div class="demo__side">
      <ol class="demo__steps">
        <li v-for="(step, i) in steps" :key="step.src" :class="{ 'is-on': i === current }">
          <button type="button" class="demo__step" :aria-current="i === current ? 'step' : undefined" @click="select(i)">
            <span class="demo__n" aria-hidden="true">{{ i + 1 }}</span>
            <span class="demo__title">{{ pick(step.title) }}</span>
          </button>
          <div v-if="i === current" class="demo__more">
            <p>{{ pick(step.text) }}</p>
            <span
              v-if="playing"
              :key="current"
              class="demo__bar"
              :style="{ animationDuration: `${STEP_MS}ms`, animationPlayState: running ? 'running' : 'paused' }"
              aria-hidden="true"
              @animationend="next"
            ></span>
          </div>
        </li>
      </ol>

      <button type="button" class="demo__toggle" :aria-pressed="!playing" @click="playing = !playing">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path v-if="playing" d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" />
          <path v-else d="M8 5.500v13l11-6.500z" />
        </svg>
        {{ playing ? t('projects.pause') : t('projects.play') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--space-5);
  align-items: center;
  justify-items: center;
}

/* Phone frame: the screenshots are real, the frame is only a border. */
.demo__phone {
  position: relative;
  width: min(13rem, 62vw);
  aspect-ratio: 600 / 1333;
  padding: 0.5rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 2rem;
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.35);
}

.demo__shot {
  position: absolute;
  inset: 0.5rem;
  width: calc(100% - 1rem);
  height: calc(100% - 1rem);
  border-radius: 1.5rem;
  object-fit: cover;
  opacity: 0;
  transition: opacity var(--motion-slow) var(--ease-out);
}

.demo__shot.is-on {
  opacity: 1;
}

.demo__side {
  display: grid;
  gap: var(--space-4);
  width: 100%;
  max-width: 22rem;
}

.demo__steps {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.demo__steps li {
  border-bottom: 1px solid var(--line);
}

.demo__step {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 2.75rem;
  padding: var(--space-2) 0;
  background: none;
  border: 0;
  color: var(--text-muted);
  font: inherit;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: color var(--motion-fast) ease;
}

.demo__step:hover,
.is-on .demo__step {
  color: var(--text);
}

.demo__n {
  display: grid;
  flex: none;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  font-size: 0.8125rem;
  transition:
    background-color var(--motion-fast) ease,
    color var(--motion-fast) ease;
}

.is-on .demo__n {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-contrast);
}

.demo__more {
  position: relative;
  padding: 0 0 var(--space-4) calc(1.75rem + var(--space-3));
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.demo__more p {
  margin: 0;
}

.demo__bar {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  animation: fill linear forwards;
}

@keyframes fill {
  to {
    transform: scaleX(1);
  }
}

.demo__toggle {
  display: inline-flex;
  gap: var(--space-2);
  align-items: center;
  justify-self: start;
  min-height: 2.75rem;
  padding: 0;
  background: none;
  border: 0;
  color: var(--text-muted);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
}

.demo__toggle:hover {
  color: var(--text);
}

@media (min-width: 48rem) {
  .demo {
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--space-6);
    justify-items: stretch;
  }

  .demo__phone {
    width: 12rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo__shot {
    transition: none;
  }
}
</style>
