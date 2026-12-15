<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const INTERVAL_MS = 2800

const { t, tm } = useI18n()
// Counted from the messages, so a phrase can be added or removed there alone.
const count = computed(() => (tm('about.rotate') as unknown[]).length)
const index = ref(0)
const phrase = computed(() => t(`about.rotate[${index.value}]`))
const all = computed(() => Array.from({ length: count.value }, (_, i) => t(`about.rotate[${i}]`)))

let timer = 0

onMounted(() => {
  // With reduced motion the first phrase stays; the full list is always available to screen readers.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(() => (index.value = (index.value + 1) % count.value), INTERVAL_MS)
})

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <div class="line">
    <ul class="visually-hidden">
      <li v-for="item in all" :key="item">{{ item }}</li>
    </ul>
    <p class="line__name" aria-hidden="true">Andrés Díaz</p>
    <div class="line__stage" aria-hidden="true">
      <Transition name="swap" mode="out-in">
        <p :key="index" class="line__phrase">{{ phrase }}</p>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.line__name {
  margin-bottom: var(--space-3);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

/* Two lines of height on every screen, so the text below never jumps. */
.line__stage {
  min-height: 2.2em;
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 5.6vw, 4.6rem);
  line-height: 1.1;
}

.line__phrase {
  max-width: 16ch;
}

.swap-enter-active {
  transition:
    opacity var(--motion-slow) var(--ease-out),
    transform var(--motion-slow) var(--ease-out);
}

.swap-leave-active {
  transition:
    opacity var(--motion-fast) ease-in,
    transform var(--motion-fast) ease-in;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(14px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-14px);
}
</style>
