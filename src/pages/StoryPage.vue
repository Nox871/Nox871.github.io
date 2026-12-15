<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageViewer from '../components/ImageViewer.vue'
import LangToggle from '../components/LangToggle.vue'
import SpriteAnim from '../components/SpriteAnim.vue'
import StoryBlock from '../components/StoryBlock.vue'
import TechIcon from '../components/TechIcon.vue'
import ThemeToggle from '../components/ThemeToggle.vue'
import { useLocale } from '../composables/useLocale'
import { projects } from '../data/projects'
import { lino, manchitas, stories } from '../data/stories'

const props = defineProps<{ id: string }>()

const { t } = useI18n()
const { pick } = useLocale()
const base = import.meta.env.BASE_URL
/** The screenshot open in the viewer. */
const zoomed = ref<number | null>(null)

const project = computed(() => projects.find((item) => item.id === props.id)!)
const story = computed(() => stories[props.id]!)

const next = computed(() => {
  const withStory = projects.filter((item) => stories[item.id])
  return withStory[withStory.findIndex((item) => item.id === props.id) + 1]
})

/** Back to the portfolio, at the project the reader came from. */
const back = computed(() => ({ path: '/', hash: `#project-${props.id}` }))

// Reading progress (0 to 1) and the chapter that is in the middle of the screen.
const progress = ref(0)
const active = ref(0)
const chapters = ref<HTMLElement[]>([])
let observer: IntersectionObserver | undefined

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 1
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = Number((entry.target as HTMLElement).dataset.index)
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  chapters.value.forEach((element) => observer!.observe(element))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

function goTo(index: number) {
  chapters.value.find((element) => Number(element.dataset.index) === index)?.scrollIntoView()
}

useHead({ title: computed(() => `${project.value.name} · ${t('story.title')}`) })
</script>

<template>
  <header class="bar">
    <div class="bar__inner">
      <RouterLink class="bar__back" :to="back">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 12H5m6-6-6 6 6 6" />
        </svg>
        {{ t('story.back') }}
      </RouterLink>
      <div class="bar__tools">
        <LangToggle />
        <ThemeToggle />
      </div>
    </div>
    <span class="bar__progress" :style="{ transform: `scaleX(${progress})`, background: story.tone }" aria-hidden="true"></span>
  </header>

  <main id="main" class="story" :style="{ '--tone': story.tone }">
    <section class="hero">
      <div class="wrap hero__grid">
        <div>
          <h1>{{ project.name }}</h1>
          <p class="hero__hook">{{ pick(story.hook) }}</p>
          <p class="hero__summary">{{ pick(project.description) }}</p>
          <p v-if="story.draft" class="hero__draft">{{ t('story.draft') }}</p>
          <dl class="facts">
            <div v-for="(fact, i) in story.facts" :key="i">
              <dt>{{ pick(fact.label) }}</dt>
              <dd>{{ pick(fact.value) }}</dd>
            </div>
          </dl>
          <ul class="hero__highlights">
            <li v-for="item in project.highlights" :key="item.es">{{ pick(item) }}</li>
          </ul>
          <ul class="stack" :aria-label="t('projects.stack')">
            <li v-for="item in project.stack" :key="item"><TechIcon :name="item" />{{ item }}</li>
          </ul>
          <div v-if="story.play || project.links.length" class="actions">
            <a v-if="story.play" class="actions__main" :href="story.play" target="_blank" rel="noopener noreferrer">{{ t('story.play') }}</a>
            <a
              v-for="link in project.links.filter((item) => item.url !== story.play)"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              >{{ pick(link.label) }}</a
            >
          </div>
        </div>

        <div v-if="story.visual === 'phones' && project.images" class="phones">
          <img
            v-for="(image, i) in project.images"
            :key="image.src"
            :src="`${base}${image.src}`"
            :alt="pick(image.alt)"
            :title="t('story.zoom')"
            width="600" height="1333"
            class="zoomable"
            role="button"
            tabindex="0"
            @click="zoomed = i"
            @keydown.enter="zoomed = i"
            @keydown.space.prevent="zoomed = i"
          />
        </div>
        <div v-else-if="story.visual === 'screens' && project.images" class="screens">
          <img
            v-for="(image, i) in project.images"
            :key="image.src"
            :src="`${base}${image.src}`"
            :alt="pick(image.alt)"
            :title="t('story.zoom')"
            width="1440" height="900"
            class="zoomable"
            role="button"
            tabindex="0"
            @click="zoomed = i"
            @keydown.enter="zoomed = i"
            @keydown.space.prevent="zoomed = i"
          />
        </div>
        <div v-else-if="story.visual === 'pixel'" class="scene" :style="{ backgroundImage: `url(${base}assets/hilo/escenario.webp)` }">
          <SpriteAnim :sprite="lino" :scale="3" />
          <SpriteAnim :sprite="manchitas" :scale="3" />
        </div>
        <div v-else class="mark" aria-hidden="true">
          <span>{{ project.name.charAt(0) }}</span>
          <p>{{ t('story.noShots') }}</p>
        </div>
      </div>
    </section>

    <div class="wrap body">
      <nav class="index" :aria-label="t('story.index')">
        <ol>
          <li v-for="(chapter, i) in story.chapters" :key="i">
            <button type="button" :class="{ 'is-active': active === i }" :aria-current="active === i ? 'step' : undefined" @click="goTo(i)">
              {{ pick(chapter.kicker) }}
            </button>
          </li>
        </ol>
      </nav>

      <div>
        <section v-for="(chapter, i) in story.chapters" :key="i" ref="chapters" :data-index="i" class="chapter">
          <p class="chapter__kicker">{{ pick(chapter.kicker) }}</p>
          <h2>{{ pick(chapter.title) }}</h2>
          <p v-for="(paragraph, j) in chapter.body" :key="j" class="chapter__text">{{ pick(paragraph) }}</p>
          <StoryBlock v-if="chapter.block" class="chapter__block" :block="chapter.block" :images="project.images" />
        </section>

        <figure v-if="story.video" class="video">
          <video controls playsinline preload="none" width="960" height="540" :poster="`${base}${story.video.poster}`">
            <source :src="`${base}${story.video.src}`" type="video/mp4" />
          </video>
          <figcaption>{{ pick(story.video.caption) }}</figcaption>
        </figure>
      </div>
    </div>

    <nav class="after" :aria-label="t('story.more')">
      <RouterLink v-if="next" class="after__next" :to="`/proyectos/${next.id}`" :style="{ '--tone': stories[next.id]!.tone }">
        <span class="wrap">
          <span>{{ t('story.next') }} →</span>
          <strong>{{ next.name }}</strong>
          <em>{{ pick(stories[next.id]!.hook) }}</em>
        </span>
      </RouterLink>
      <div class="wrap">
        <RouterLink class="after__back" :to="back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          {{ t('story.back') }}
        </RouterLink>
      </div>
    </nav>
    <ImageViewer v-if="project.images" v-model="zoomed" :images="project.images" />
  </main>
</template>

<style scoped>
.hero__summary {
  margin-top: var(--space-4);
  max-width: 36rem;
  margin-bottom: var(--space-5);
}

.hero__highlights {
  display: grid;
  gap: var(--space-2);
  max-width: 36rem;
  margin: 0 0 var(--space-5);
  padding-left: 1.1rem;
  color: var(--text-muted);
}

.after__back svg {
  margin-right: var(--space-2);
  vertical-align: middle;
}

.wrap {
  display: block;
  width: min(72rem, 100% - 2 * var(--space-4));
  margin-inline: auto;
}

.bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  width: min(72rem, 100% - 2 * var(--space-4));
  margin-inline: auto;
  padding-block: var(--space-3);
}

.bar__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  color: var(--text);
  font-weight: 500;
  text-decoration: none;
}

.bar__tools {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.bar__progress {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 3px;
  transform-origin: left;
}

.hero {
  padding-block: var(--space-7);
  background: color-mix(in srgb, var(--tone) 13%, var(--surface));
}

.hero__grid {
  display: grid;
  gap: var(--space-7);
  align-items: center;
}

.hero h1 {
  margin: 0;
  font-size: clamp(3rem, 8vw, 6rem);
  line-height: 1.05;
}

.hero__hook {
  margin: var(--space-4) 0 0;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  line-height: 1.2;
}

.hero__draft {
  display: inline-block;
  margin: var(--space-4) 0 0;
  padding: var(--space-1) var(--space-3);
  border: 1px dashed currentColor;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.facts {
  margin: var(--space-6) 0 0;
  border-top: 1px solid var(--line);
}

.facts div {
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: var(--space-3);
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--line);
}

.facts dt {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.facts dd {
  margin: 0;
  font-weight: 500;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
}

.stack li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-5);
  margin-top: var(--space-5);
}

.actions a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: var(--text);
  font-weight: 600;
  text-underline-offset: 4px;
}

.actions .actions__main {
  padding-inline: var(--space-5);
  background: var(--text);
  color: var(--surface);
  border-radius: 2rem;
  text-decoration: none;
}

/* Three real screens, fanned out. */
.phones {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-block: var(--space-4);
}

.phones img {
  width: min(12rem, 34%);
  height: auto;
  border: 6px solid var(--surface);
  border-radius: 1.5rem;
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.45);
}

.phones img:nth-child(1) {
  transform: rotate(-6deg) translateX(12%);
}

.phones img:nth-child(2) {
  z-index: 1;
  transform: translateY(-4%) scale(1.08);
}

.phones img:nth-child(3) {
  transform: rotate(6deg) translateX(-12%);
}

/* A click opens the screenshot at full size. */
.zoomable {
  cursor: zoom-in;
  user-select: none;
}

/* One screen in front and the other two side by side below it. */
.screens {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.screens img {
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  box-shadow: 0 30px 60px -35px rgb(0 0 0 / 0.45);
}

.screens img:first-child {
  grid-column: 1 / -1;
}

.scene {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: var(--space-5);
  min-height: 22rem;
  padding-bottom: var(--space-6);
  background-position: center;
  background-size: cover;
  image-rendering: pixelated;
  border-radius: 1.5rem;
}

.mark {
  display: grid;
  place-content: center;
  justify-items: center;
  min-height: 22rem;
  border: 1px solid color-mix(in srgb, var(--tone) 50%, transparent);
  border-radius: 1.5rem;
}

.mark span {
  font-family: var(--font-display);
  font-size: 11rem;
  line-height: 1;
  color: var(--tone);
}

.mark p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.body {
  display: grid;
  gap: var(--space-7);
}

.index {
  display: none;
}

.chapter {
  padding-block: var(--space-8);
  scroll-margin-top: 4rem;
}

.chapter + .chapter {
  border-top: 1px solid var(--line);
}

.chapter__kicker {
  margin: 0 0 var(--space-3);
  font-weight: 600;
  font-size: 0.875rem;
  color: color-mix(in srgb, var(--tone) 70%, var(--text));
}

.chapter h2 {
  max-width: 18ch;
  margin: 0;
  font-size: clamp(2.25rem, 5vw, 3.75rem);
  line-height: 1.08;
}

.chapter__text {
  max-width: 36rem;
  margin: var(--space-5) 0 0;
  font-size: 1.1875rem;
  line-height: 1.6;
}

.chapter__block {
  margin-top: var(--space-6);
}

.video {
  margin: 0 0 var(--space-7);
}

.video video {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 1rem;
  background: #000;
}

.after__next {
  display: block;
  padding-block: var(--space-7);
  background: color-mix(in srgb, var(--tone) 72%, #000);
  color: #fff;
  text-decoration: none;
}

.after__next .wrap > * {
  display: block;
}

.after__next strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(3rem, 8vw, 5.5rem);
  line-height: 1.1;
}

.after__next em {
  opacity: 0.85;
}

.after__next:hover strong {
  text-decoration: underline;
  text-decoration-thickness: 2px;
}

.after__back {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  margin-block: var(--space-5);
  color: var(--text);
  font-weight: 500;
}

@media (min-width: 60rem) {
  .hero__grid {
    grid-template-columns: 1.05fr 1fr;
  }

  .body {
    grid-template-columns: 13rem minmax(0, 1fr);
  }

  .index {
    display: block;
    position: sticky;
    top: 6rem;
    align-self: start;
    padding-top: var(--space-8);
  }

  .index ol {
    margin: 0;
    padding: 0;
    list-style: none;
    border-left: 2px solid var(--line);
  }

  .index button {
    width: 100%;
    min-height: 2.75rem;
    margin-left: -2px;
    padding: var(--space-2) var(--space-4);
    background: none;
    border: 0;
    border-left: 2px solid transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 0.9375rem;
    text-align: left;
    cursor: pointer;
  }

  .index button.is-active {
    border-left-color: var(--tone);
    color: var(--text);
    font-weight: 600;
  }
}
</style>

<!-- Not scoped on purpose: it depends on the theme set on the <html> element. -->
<style>
:root[data-theme='dark'] .story > .hero {
  background: color-mix(in srgb, var(--tone) 28%, var(--surface));
}
</style>
