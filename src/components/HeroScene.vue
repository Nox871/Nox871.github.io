<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { DESCENT_STEPS, useDescent } from '../composables/useDescent'
import { useGreeting } from '../composables/useGreeting'
import { useLocale } from '../composables/useLocale'
import { profile } from '../data/profile'
import GuidePreview from './GuidePreview.vue'

const { t } = useI18n()
const { greetingKey } = useGreeting()

const section = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const { step, goTo } = useDescent(section, stage, canvas)

const { pick } = useLocale()
// The resume follows the language of the page.
const cvUrl = computed(() => `${import.meta.env.BASE_URL}${pick(profile.cv)}`)
const beats = [0, 1, 2, 3, 4]
/** The beat about my pixel art guide also shows it. */
const GUIDE_BEAT = 3
const beatRange = (step: number) => {
  const at = step / DESCENT_STEPS
  return { '--a': at - 0.07, '--b': at - 0.03, '--c': at + 0.03, '--d': at + 0.07 }
}
const ticks = Array.from({ length: DESCENT_STEPS + 1 }, (_, index) => index)
</script>

<template>
  <section ref="section" class="descent" id="top">
    <div ref="stage" class="stage">
      <canvas ref="canvas" class="stage__canvas" aria-hidden="true"></canvas>
      <div class="stage__ground" aria-hidden="true"></div>

      <!-- Each beat is visible while --p is between its two ramps (see --a to --d). -->
      <div class="beat beat--intro" style="--a: -1; --b: 0; --c: 0.02; --d: 0.065">
        <p class="beat__name">{{ t('descent.name') }}</p>
        <p class="beat__role">{{ t('descent.role') }}</p>
      </div>

      <!-- One beat per scroll step: each is fully visible exactly when its step is reached. -->
      <div
        v-for="index in beats"
        :key="index"
        class="beat"
        :class="{ 'is-current': step === index + 1 }"
        :style="beatRange(index + 1)"
        :aria-hidden="step !== index + 1"
      >
        <p class="beat__label">{{ t(`descent.beats[${index}].label`) }}</p>
        <p class="beat__figure">{{ t(`descent.beats[${index}].figure`) }}</p>
        <p class="beat__title">{{ t(`descent.beats[${index}].title`) }}</p>
        <GuidePreview v-if="index === GUIDE_BEAT" :tabbable="step === index + 1" />
      </div>

      <p class="hint" aria-hidden="true">
        <span>{{ t('descent.hint') }}</span>
        <i></i>
      </p>

      <div class="hero" :class="{ 'is-current': step === DESCENT_STEPS }">
        <h1 class="hero__title">
          <span class="visually-hidden">Andrés Díaz. </span>{{ t(greetingKey) }}
        </h1>
        <p class="hero__intro">{{ t('hero.intro') }}</p>
        <a class="cv" :href="cvUrl" download>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
          </svg>
          <span>{{ t('hero.cvTitle') }}</span>
          <small>{{ t('hero.cvSubtitle') }}</small>
        </a>
      </div>

      <ol class="rail" :aria-label="t('descent.rail')">
        <li v-for="tick in ticks" :key="tick">
          <button
            type="button"
            class="rail__tick"
            :class="{ 'is-active': tick === step, 'is-passed': tick < step }"
            :aria-label="`${tick + 1} / ${ticks.length}`"
            :aria-current="tick === step ? 'step' : undefined"
            @click="goTo(tick)"
          ></button>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* Without JavaScript, or with reduced motion, the scene is simply its final state. */
.descent {
  position: relative;
  min-height: 100vh;
}

.stage {
  --p: 1;
  position: relative;
  height: 100vh;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(to bottom, #1a8ae6, #d8f2ff);
}

:root[data-theme='dark'] .stage {
  background: linear-gradient(to bottom, #03060f, #14285f);
}

.stage__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Blends the bottom of the scene into the page that follows. */
.stage__ground {
  position: absolute;
  inset: auto 0 0;
  height: 14%;
  background: linear-gradient(to bottom, transparent, var(--surface));
}

.beat {
  --alpha: clamp(
    0,
    min(calc((var(--p) - var(--a)) / (var(--b) - var(--a))), calc((var(--d) - var(--p)) / (var(--d) - var(--c)))),
    1
  );
  position: absolute;
  inset: 50% 0 auto;
  display: grid;
  gap: var(--space-4);
  justify-items: center;
  padding-inline: var(--space-5);
  text-align: center;
  color: var(--scene-text);
  text-shadow: var(--scene-shadow);
  opacity: var(--alpha);
  transform: translateY(calc(-50% + (1 - var(--alpha)) * 24px));
  pointer-events: none;
}

/* Links inside a beat can only be used while that beat is on screen. */
.beat.is-current :deep(a) {
  pointer-events: auto;
}

.beat--intro {
  inset: auto 0 18vh;
  transform: translateY(calc((1 - var(--alpha)) * 24px));
}

.beat__name {
  font-family: var(--font-display);
  font-size: clamp(4rem, 14vw, 11rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
}

.beat__role {
  font-size: clamp(1rem, 2vw, 1.25rem);
  font-weight: 500;
  letter-spacing: 0.04em;
}

.beat__label {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.beat__figure {
  font-family: var(--font-display);
  font-size: clamp(4.4rem, 14vw, 11rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
}

.beat__title {
  max-width: 30ch;
  font-size: clamp(1.05rem, 2vw, 1.4rem);
  font-weight: 500;
}

.hint {
  position: absolute;
  inset: auto 0 var(--space-5);
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--scene-text);
  text-shadow: var(--scene-shadow);
  opacity: clamp(0, calc(1 - var(--p) * 12), 1);
}

.hint i {
  width: 1px;
  height: 2.5rem;
  background: currentColor;
  transform-origin: top;
  animation: hint 1.8s var(--ease-out) infinite;
}

@keyframes hint {
  0% {
    transform: scaleY(0);
  }
  60%,
  100% {
    transform: scaleY(1);
    opacity: 0;
  }
}

.hero {
  position: absolute;
  inset: 33% 0 auto;
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  width: min(100% - 2 * var(--space-5), 64rem);
  margin-inline: auto;
  color: var(--hero-text);
  text-shadow: var(--hero-shadow);
  opacity: clamp(0, calc((var(--p) - 0.89) / 0.07), 1);
  transform: translateY(calc((1 - var(--p)) * 80px));
  /* Invisible for most of the descent: it must not cover the links of the beats. */
  pointer-events: none;
}

.hero.is-current {
  pointer-events: auto;
}

.hero__title {
  font-size: clamp(3rem, 9vw, 7.4rem);
  line-height: 0.98;
}

.hero__intro {
  max-width: 40rem;
  font-size: clamp(1.05rem, 1.6vw, 1.25rem);
}

.cv {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-5);
  min-height: 3rem;
  border-radius: var(--radius-pill);
  background: var(--scene-text);
  color: #0a1c36;
  font-weight: 600;
  text-decoration: none;
  text-shadow: none;
  transition: transform var(--motion-base) var(--ease-out);
}

.cv small {
  font-size: 0.875rem;
  font-weight: 400;
  color: #3a4d6b;
}

.cv:hover {
  transform: translateY(-2px);
}

.rail {
  position: absolute;
  inset: 50% var(--space-4) auto auto;
  display: grid;
  gap: 0.15rem;
  margin: 0;
  padding: 0;
  list-style: none;
  transform: translateY(-50%);
}

.rail__tick {
  display: block;
  position: relative;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.rail__tick::after {
  content: '';
  position: absolute;
  inset: 50% 0.35rem auto auto;
  width: 0.7rem;
  height: 2px;
  border-radius: 2px;
  background: var(--scene-text);
  opacity: 0.4;
  transition: width var(--motion-base) var(--ease-out), opacity var(--motion-base) var(--ease-out);
}

.rail__tick.is-passed::after {
  opacity: 0.7;
}

.rail__tick.is-active::after {
  width: 1.3rem;
  opacity: 1;
}

@media (max-width: 640px) {
  .cv small {
    display: none;
  }

  .rail {
    right: 0;
  }

  .hero {
    inset-block-start: 36%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hint,
  .rail,
  .beat {
    display: none;
  }

  .hero {
    position: relative;
    inset: auto;
    padding-block: 38vh 14vh;
    transform: none;
    opacity: 1;
  }
}
</style>

<!-- Not scoped on purpose: these rules depend on classes of the <html> element. -->
<style>
.has-scene .descent {
  height: 330vh;
}

.has-scene .descent .stage {
  position: sticky;
  top: 0;
}
</style>
