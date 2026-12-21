<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useLocale } from '../composables/useLocale'
import { projects } from '../data/projects'
import { lino, manchitas, stories } from '../data/stories'
import type { Project } from '../data/types'
import ImageViewer from './ImageViewer.vue'
import TechIcon from './TechIcon.vue'
import ThreadBox from './ThreadBox.vue'

const { t } = useI18n()
const { pick } = useLocale()
const router = useRouter()
const base = import.meta.env.BASE_URL

const current = ref(0)
const zoomed = ref<number | null>(null)
const project = computed(() => projects[current.value]!)
const tone = (item: Project) => stories[item.id]?.tone ?? '#6d5ae6'
const cover = (item: Project) => item.cover ?? item.images?.[0]?.src
const visibleLinks = (item: Project) => item.links.filter((link) => !link.storyOnly)
const number = (index: number) => String(index + 1).padStart(2, '0')

const rows = ref<HTMLButtonElement[]>([])
/** A click on a name goes to that project's story. */
function open(index: number) {
  select(index)
  if (stories[projects[current.value]!.id]) router.push(`/proyectos/${projects[current.value]!.id}`)
}

function select(index: number, focus = false) {
  current.value = (index + projects.length) % projects.length
  if (focus) rows.value[current.value]?.focus()
}

// The arrows move through the list; they must not also trigger the page-by-page scroll.
function onKey(event: KeyboardEvent) {
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!step) return
  event.preventDefault()
  event.stopPropagation()
  select(current.value + step, true)
}

// Coming back from a story lands on the project it was about.
function fromHash() {
  const id = location.hash.replace('#project-', '')
  const index = projects.findIndex((item) => item.id === id)
  if (location.hash.startsWith('#project-') && index >= 0) current.value = index
}
onMounted(() => {
  fromHash()
  window.addEventListener('hashchange', fromHash)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', fromHash))

// The picture leans slightly towards the pointer. Touch screens and reduced motion skip it.
const tilt = ref({ x: 0, y: 0 })
function lean(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  tilt.value = { x: ((event.clientX - box.left) / box.width - 0.5) * 2, y: ((event.clientY - box.top) / box.height - 0.5) * 2 }
}
const level = () => (tilt.value = { x: 0, y: 0 })
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <!-- One soft glow per project, in the colour of its story. -->
    <span v-for="(item, index) in projects" :key="item.id" class="glow" :class="{ on: current === index }" :style="{ '--tone': tone(item) }" aria-hidden="true"></span>

    <div class="container">
      <p class="eyebrow">{{ t('nav.projects') }}</p>
      <h2 id="projects-title" class="visually-hidden">{{ t('projects.lead') }}</h2>

      <div class="projects__body">
        <ul class="list" :aria-label="t('projects.index')" @keydown="onKey">
          <li v-for="(item, index) in projects" :key="item.id">
            <button
              :id="`project-${item.id}`"
              ref="rows"
              type="button"
              class="row"
              :class="{ 'is-on': current === index }"
              :aria-current="current === index ? 'true' : undefined"
              @mouseenter="select(index)"
              @focus="select(index)"
              @click="open(index)"
            >
              <span class="row__number" aria-hidden="true">{{ number(index) }}</span>
              <span class="row__name">{{ item.name }}</span>
              <span class="row__more">
                <span class="row__tagline">{{ pick(item.tagline) }}</span>
                <span class="row__stack"><span v-for="tech in item.main" :key="tech"><TechIcon :name="tech" />{{ tech }}</span></span>
              </span>
            </button>
          </li>
        </ul>

        <div class="stage">
          <div class="stage__tilt" :style="{ transform: `perspective(1100px) rotateY(${tilt.x * 4}deg) rotateX(${tilt.y * -3}deg)` }" @pointermove="lean" @pointerleave="level">
            <Transition name="swap" mode="out-in">
              <div :key="project.id" class="frame" :style="{ '--tone': tone(project) }">
                <ThreadBox v-if="project.id === 'hilo'" :sprites="[lino, manchitas]" />
                <button v-else-if="cover(project)" type="button" class="frame__shot" :aria-label="`${t('story.zoom')}: ${project.name}`" @click="zoomed = 0">
                  <img :src="`${base}${cover(project)}`" :alt="pick(project.images![0]!.alt)" width="1440" height="900" />
                </button>
                <div v-else class="frame__text">
                  <h3>{{ project.name }}</h3>
                  <p>{{ pick(project.description) }}</p>
                  <ul><li v-for="line in project.highlights" :key="line.en">{{ pick(line) }}</li></ul>
                </div>
              </div>
            </Transition>
          </div>
          <Transition name="fade" mode="out-in">
            <div :key="project.id" class="stage__foot">
              <div class="stage__actions">
                <a v-for="link in visibleLinks(project)" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">{{ pick(link.label) }}</a>
                <RouterLink v-if="stories[project.id]" class="stage__story" :to="`/proyectos/${project.id}`">{{ t('story.cta') }}</RouterLink>
              </div>
            </div>
          </Transition>
        </div>

        <!-- On a phone there is no room for a list and a picture side by side: plain cards. -->
        <ul class="cards">
          <li v-for="item in projects" :key="item.id" :style="{ '--tone': tone(item) }">
            <RouterLink v-if="cover(item) && item.id !== 'hilo'" :to="`/proyectos/${item.id}`" tabindex="-1">
              <img :src="`${base}${cover(item)}`" :alt="pick(item.images![0]!.alt)" width="1440" height="900" loading="lazy" />
            </RouterLink>
            <ThreadBox v-else-if="item.id === 'hilo'" :sprites="[lino, manchitas]" />
            <h3>{{ item.name }}</h3>
            <p>{{ pick(item.tagline) }}</p>
            <ul class="cards__stack"><li v-for="tech in item.main" :key="tech"><TechIcon :name="tech" />{{ tech }}</li></ul>
            <div class="stage__actions">
              <a v-for="link in visibleLinks(item)" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">{{ pick(link.label) }}</a>
              <RouterLink v-if="stories[item.id]" class="stage__story" :to="`/proyectos/${item.id}`">{{ t('story.cta') }}</RouterLink>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <ImageViewer v-if="project.images" v-model="zoomed" :images="project.images" />
  </section>
</template>

<style scoped>
.projects {
  position: relative;
  overflow: hidden;
  background: linear-gradient(to bottom, var(--surface), var(--surface-alt) 12rem);
}

.glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(55% 60% at 72% 48%, color-mix(in srgb, var(--tone) 32%, transparent), transparent);
  opacity: 0;
  transition: opacity var(--motion-slow) var(--ease-out);
  pointer-events: none;
}

.glow.on {
  opacity: 1;
}

.container {
  position: relative;
}

.projects__body {
  display: block;
}

.list,
.stage__tilt,
.stage__foot {
  display: none;
}

.cards {
  display: grid;
  gap: var(--space-7);
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
}

.cards > li {
  display: grid;
  gap: var(--space-3);
  justify-items: start;
}

.cards img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  border: 1px solid var(--line);
  border-radius: 1rem;
}

.cards a:has(> img) {
  display: block;
  width: 100%;
}

.cards h3 {
  margin: 0;
  font-size: 2rem;
}

.cards p {
  margin: 0;
  color: var(--text-muted);
}

.cards__stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  font-weight: 500;
}

.cards__stack li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.cards__stack .icon {
  width: 1.125rem;
  height: 1.125rem;
  color: var(--text-muted);
}

.stage__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--space-5);
}

.stage__actions a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: var(--text);
  font-weight: 600;
  text-underline-offset: 4px;
}

.stage__actions .stage__story {
  padding-inline: var(--space-5);
  border-radius: 2rem;
  background: var(--accent);
  color: var(--accent-contrast);
  text-decoration: none;
}

/* Desktop: the list on the left, the picture on the right, all on one screen. */
@media (min-width: 60rem) {
  .projects {
    display: flex;
    align-items: center;
    min-height: 100vh;
    min-height: 100svh;
    padding-block: 68px 0;
  }

  .cards {
    display: none;
  }

  .projects__body {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.3fr);
    gap: var(--space-8);
    align-items: center;
    margin-top: var(--space-6);
  }

  .list {
    display: block;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .stage__tilt,
  .stage__foot {
    display: flex;
  }

  .row {
    display: grid;
    grid-template-columns: 4rem 1fr;
    align-items: baseline;
    width: 100%;
    padding: var(--space-3) 0 var(--space-3) var(--space-4);
    border: 0;
    border-top: 1px solid var(--line);
    border-left: 3px solid transparent;
    background: none;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition:
      color var(--motion-base) var(--ease-out),
      border-color var(--motion-base) var(--ease-out);
  }

  .row.is-on {
    border-left-color: var(--accent);
    color: var(--text);
  }

  .row__number {
    font-family: var(--font-display);
    font-size: clamp(2rem, 3.4vw, 3.25rem);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    opacity: 0.7;
  }

  .row__name {
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 2.8vw, 2.75rem);
    line-height: 1.1;
    transition: transform var(--motion-base) var(--ease-out);
  }

  .row.is-on .row__name {
    transform: translateX(0.5rem);
  }

  /* Only the chosen row opens up, so the list stays short and the choice reads at a glance. */
  .row__more {
    display: grid;
    grid-column: 2;
    grid-template-rows: 0fr;
    align-items: center;
    padding-left: 0.5rem;
    opacity: 0;
    transition:
      grid-template-rows var(--motion-base) var(--ease-out),
      opacity var(--motion-base) var(--ease-out);
  }

  .row__more > * {
    min-height: 0;
    overflow: hidden;
  }

  .row.is-on .row__more {
    grid-template-rows: 1fr;
    padding-top: var(--space-1);
    opacity: 1;
  }

  .row__tagline {
    color: var(--text-muted);
    font-size: 1rem;
  }

  .row__stack {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-4);
    margin-top: var(--space-2);
    font-size: 0.875rem;
    font-weight: 500;
  }

  .row__stack > span {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
  }

  .row__stack .icon {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--text-muted);
  }

  .stage {
    display: grid;
    gap: var(--space-4);
    min-width: 0;
  }

  .stage__tilt {
    transition: transform var(--motion-base) var(--ease-out);
  }

  .frame {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    display: grid;
    align-items: center;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 1.25rem;
    background: color-mix(in srgb, var(--tone) 16%, var(--surface));
    box-shadow:
      0 40px 80px -40px color-mix(in srgb, var(--tone) 70%, transparent),
      0 0 0 1px color-mix(in srgb, var(--tone) 22%, transparent);
  }

  .frame__shot {
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: zoom-in;
  }

  .frame__shot img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }

  .stage__foot {
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-3) var(--space-5);
  }
}

.swap-enter-active,
.swap-leave-active,
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity var(--motion-base) var(--ease-out),
    transform var(--motion-base) var(--ease-out);
}

.swap-enter-from {
  opacity: 0;
  transform: translateX(1.5rem) scale(0.98);
}

.swap-leave-to {
  opacity: 0;
  transform: translateX(-1.5rem) scale(0.98);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-from,
  .swap-leave-to {
    transform: none;
  }
}

.frame__text {
  display: grid;
  gap: 0.75rem;
  align-content: center;
  aspect-ratio: 1440 / 900;
  padding: 2rem;
}
</style>
