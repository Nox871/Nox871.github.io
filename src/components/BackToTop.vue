<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const visible = ref(false)
let lastY = 0

function onScroll() {
  // On the home page it waits until the projects are behind, so it never sits on the opening screens.
  const about = document.getElementById('about')
  const after = about ? about.offsetTop - window.innerHeight / 2 : window.innerHeight * 0.8
  const y = window.scrollY
  // On a phone it would cover text while reading down, so there it only comes with a scroll up.
  const narrow = window.matchMedia('(max-width: 59.99rem)').matches
  visible.value = y > after && (!narrow || y < lastY)
  lastY = y
}

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <button type="button" class="top" :class="{ 'is-visible': visible }" :aria-label="t('nav.top')" :title="t('nav.top')" @click="toTop">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 19V5m-6 6 6-6 6 6" />
    </svg>
  </button>
</template>

<style scoped>
.top {
  position: fixed;
  right: var(--space-4);
  bottom: calc(var(--space-4) + env(safe-area-inset-bottom));
  z-index: 45;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--accent);
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition:
    opacity var(--motion-base) var(--ease-out),
    transform var(--motion-base) var(--ease-out),
    visibility var(--motion-base);
}

.top.is-visible {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.top:hover {
  background: var(--surface-alt);
}
</style>
