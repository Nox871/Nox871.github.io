<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import type { Sprite } from '../data/stories'

/**
 * A corner of the game's first level. It starts grey; each thread picked up sends the
 * same ring of colour as in the game and gives a third of the colour back.
 * The pixel maths is a port of the quest's saturation shader.
 */
const props = defineProps<{ sprites: Sprite[]; labels?: boolean }>()

const { t } = useI18n()
const { pick } = useLocale()
const base = import.meta.env.BASE_URL

const HEIGHT = 270
const FRAME_MS = 140
// The game's values, with a narrower ring because this view is smaller than the screen.
const SPEED = 140
const RING = 200
const BRIGHTNESS = 0.5
const RING_COLOUR = 0.85
const TINT = 0.7

// Colours and order as in the game. `x` and `y` are fractions of the view.
const threads = [
  { id: 'verde', tint: [0.55, 1, 0.6], x: 0.3, y: 0.2 },
  { id: 'amarillo', tint: [1, 0.9, 0.45], x: 0.5, y: 0.2 },
  { id: 'rojo', tint: [1, 0.5, 0.45], x: 0.7, y: 0.2 },
]

const canvas = ref<HTMLCanvasElement | null>(null)
const width = ref(640)
const collected = ref<string[]>([])

/** Where each character stands, in canvas pixels. */
const places = computed(() => {
  const used = props.sprites.reduce((sum, sprite) => sum + sprite.width, 0)
  const gap = Math.min(90, (width.value - used) / (props.sprites.length + 1))
  let x = (width.value - used - gap * (props.sprites.length - 1)) / 2
  return props.sprites.map((sprite) => {
    const place = { sprite, x: Math.round(x) }
    x += sprite.width + gap
    return place
  })
})

interface Wave {
  start: number
  x: number
  y: number
  tint: number[]
  end: number
}

let context: CanvasRenderingContext2D | null = null
let waves: Wave[] = []
/** Colour already given back by the rings that have finished, from 0 to 1. */
let settled = 0
let request = 0
let drawnFrame = -1
let reduced = false
let observer: IntersectionObserver | undefined
let resizer: ResizeObserver | undefined
const images = new Map<string, HTMLImageElement>()

const smooth = (from: number, to: number, value: number) => {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return x * x * (3 - 2 * x)
}

function load(src: string) {
  const image = new Image()
  image.onload = () => draw(performance.now())
  image.src = `${base}${src}`
  images.set(src, image)
}

function draw(now: number) {
  if (!context) return
  const W = width.value
  const frame = reduced ? 0 : Math.floor(now / FRAME_MS)

  const background = images.get('assets/hilo/escenario.webp')
  context.imageSmoothingEnabled = false
  context.clearRect(0, 0, W, HEIGHT)
  if (background?.complete) context.drawImage(background, Math.round((W - background.width) / 2), 0)
  context.fillStyle = 'rgb(0 0 0 / 0.18)'
  context.fillRect(0, 0, W, HEIGHT)

  const feet = HEIGHT - (props.labels ? 22 : 10)
  for (const { sprite, x } of places.value) {
    const image = images.get(sprite.src)
    if (!image?.complete) continue
    const column = (frame % sprite.frames) * sprite.width
    context.drawImage(image, column, 0, sprite.width, sprite.height, x, feet - sprite.height, sprite.width, sprite.height)
  }

  if (settled >= 1 && !waves.length) return

  const picture = context.getImageData(0, 0, W, HEIGHT)
  const data = picture.data
  const rings = waves.map((wave) => ({ ...wave, radius: ((now - wave.start) / 1000) * SPEED }))
  const half = RING / 2

  for (let y = 0, i = 0; y < HEIGHT; y++) {
    for (let x = 0; x < W; x++, i += 4) {
      const r = data[i]!
      const g = data[i + 1]!
      const b = data[i + 2]!
      const grey = 0.299 * r + 0.587 * g + 0.114 * b
      let saturation = settled
      let crest = 0
      let tint: number[] | null = null

      for (const ring of rings) {
        const distance = Math.hypot(x - ring.x, y - ring.y)
        saturation += (1 - smooth(ring.radius - RING, ring.radius, distance)) / threads.length
        const near = 1 - Math.min(1, Math.abs(distance - ring.radius + half) / half)
        if (near > crest) {
          crest = near
          tint = ring.tint
        }
      }

      saturation = Math.min(1, saturation)
      saturation += (1 - saturation) * crest * RING_COLOUR
      let red = grey + (r - grey) * saturation
      let green = grey + (g - grey) * saturation
      let blue = grey + (b - grey) * saturation

      if (tint) {
        const mix = crest * TINT
        const light = grey * 1.5 + 51
        const bright = 1 + BRIGHTNESS * crest
        red = (red + (tint[0]! * light - red) * mix) * bright
        green = (green + (tint[1]! * light - green) * mix) * bright
        blue = (blue + (tint[2]! * light - blue) * mix) * bright
      }

      data[i] = red
      data[i + 1] = green
      data[i + 2] = blue
    }
  }
  context.putImageData(picture, 0, 0)
}

function tick(now: number) {
  const done = waves.filter((wave) => now >= wave.end)
  if (done.length) {
    settled = Math.min(1, settled + done.length / threads.length)
    waves = waves.filter((wave) => now < wave.end)
    drawnFrame = -1
  }
  const frame = Math.floor(now / FRAME_MS)
  if (waves.length || frame !== drawnFrame) {
    drawnFrame = frame
    draw(now)
  }
  request = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(request)
  request = 0
}

function collect(thread: (typeof threads)[number]) {
  collected.value = [...collected.value, thread.id]
  if (reduced) {
    settled = Math.min(1, settled + 1 / threads.length)
    draw(0)
    return
  }
  const x = thread.x * width.value
  const y = thread.y * HEIGHT
  const farthest = Math.hypot(Math.max(x, width.value - x), Math.max(y, HEIGHT - y))
  const start = performance.now()
  waves.push({ start, x, y, tint: thread.tint, end: start + ((farthest + RING) / SPEED) * 1000 })
}

onMounted(() => {
  const element = canvas.value
  if (!element) return
  context = element.getContext('2d', { willReadFrequently: true })
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  load('assets/hilo/escenario.webp')
  props.sprites.forEach((sprite) => load(sprite.src))

  // Narrow screens see a narrower piece of the level instead of a smaller one.
  resizer = new ResizeObserver(([entry]) => {
    const shown = entry!.contentRect.width
    width.value = shown >= 420 ? 640 : Math.round(Math.max(360, shown))
  })
  resizer.observe(element)

  observer = new IntersectionObserver(([entry]) => {
    stop()
    if (entry!.isIntersecting && !reduced) request = requestAnimationFrame(tick)
  })
  observer.observe(element)
})

watch(width, () => draw(performance.now()), { flush: 'post' })

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  resizer?.disconnect()
})
</script>

<template>
  <div class="box">
    <canvas ref="canvas" :width="width" :height="HEIGHT" role="img" :aria-label="sprites.map((sprite) => pick(sprite.name)).join(', ')"></canvas>

    <template v-if="labels">
      <span v-for="place in places" :key="place.sprite.src" class="name" :style="{ left: `${((place.x + place.sprite.width / 2) / width) * 100}%` }" aria-hidden="true">
        {{ pick(place.sprite.name) }}
      </span>
    </template>

    <button
      v-for="(thread, i) in threads"
      :key="thread.id"
      type="button"
      class="thread"
      :style="{ left: `${thread.x * 100}%`, top: `${thread.y * 100}%`, '--glow': `rgb(${thread.tint.map((c) => c * 255).join(' ')})`, animationDelay: `${i * -0.6}s` }"
      :disabled="collected.includes(thread.id)"
      :aria-label="`${t('story.thread')} ${i + 1}`"
      @click="collect(thread)"
    >
      <img :src="`${base}assets/hilo/hilo-${thread.id}.webp`" alt="" width="36" height="50" />
    </button>

    <p class="visually-hidden" aria-live="polite">{{ t('story.threads') }}: {{ collected.length }}/{{ threads.length }}</p>
  </div>
</template>

<style scoped>
.box {
  position: relative;
  overflow: hidden;
  border-radius: 1rem;
  background: #3b4a38;
}

canvas {
  display: block;
  width: 100%;
  height: auto;
  image-rendering: pixelated;
}

.name {
  position: absolute;
  bottom: 0.25rem;
  transform: translateX(-50%);
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  color: #fff;
  text-shadow: 0 1px 3px #000, 0 0 6px #000;
}

/* The threads float over the level, waiting to be picked up, as they do in the game. */
.thread {
  position: absolute;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3.5rem;
  margin: -1.75rem 0 0 -1.5rem;
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;
  animation: float 1.8s ease-in-out infinite alternate;
}

.thread img {
  image-rendering: pixelated;
  filter: drop-shadow(0 0 4px var(--glow)) drop-shadow(0 0 12px var(--glow));
  transition: transform var(--motion-fast) var(--ease-out);
}

.thread:hover img,
.thread:focus-visible img {
  transform: scale(1.18);
}

.thread:disabled {
  visibility: hidden;
}

@keyframes float {
  to {
    transform: translateY(-0.4rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .thread {
    animation: none;
  }
}
</style>
