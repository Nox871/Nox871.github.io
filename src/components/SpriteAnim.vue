<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../composables/useLocale'
import type { Sprite } from '../data/stories'

const props = withDefaults(defineProps<{ sprite: Sprite; scale?: number }>(), { scale: 2 })

const { pick } = useLocale()
const base = import.meta.env.BASE_URL

const style = computed(() => {
  const { width, height, frames, src } = props.sprite
  return {
    '--w': `${width * props.scale}px`,
    '--h': `${height * props.scale}px`,
    '--sheet': `${width * frames * props.scale}px`,
    '--time': `${frames * 140}ms`,
    animationTimingFunction: `steps(${frames})`,
    backgroundImage: `url(${base}${src})`,
  }
})
</script>

<template>
  <span class="sprite" role="img" :aria-label="pick(sprite.name)" :style="style"></span>
</template>

<style scoped>
/* Each step shifts the strip by one frame. Pixel art must not be smoothed. */
.sprite {
  display: inline-block;
  width: var(--w);
  height: var(--h);
  background-repeat: no-repeat;
  background-size: var(--sheet) var(--h);
  image-rendering: pixelated;
  animation: play var(--time) infinite;
}

@keyframes play {
  to {
    background-position-x: calc(-1 * var(--sheet));
  }
}

@media (prefers-reduced-motion: reduce) {
  .sprite {
    animation: none;
  }
}
</style>
