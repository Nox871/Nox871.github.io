<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import type { ProjectImage } from '../data/types'

const props = defineProps<{ images: ProjectImage[] }>()
/** Which image is open, or null when the viewer is closed. */
const index = defineModel<number | null>({ required: true })

const { t } = useI18n()
const { pick } = useLocale()
const base = import.meta.env.BASE_URL
const dialog = ref<HTMLDialogElement | null>(null)
const image = computed(() => (index.value === null ? null : props.images[index.value]))

watch(index, (value) => {
  if (value !== null && !dialog.value?.open) dialog.value?.showModal()
  if (value === null) dialog.value?.close()
})

function move(step: number) {
  if (index.value === null) return
  index.value = (index.value + step + props.images.length) % props.images.length
}
</script>

<template>
  <dialog
    ref="dialog"
    class="viewer"
    :aria-label="image ? pick(image.title) : undefined"
    @close="index = null"
    @click.self="index = null"
    @keydown.left.prevent="move(-1)"
    @keydown.right.prevent="move(1)"
  >
    <figure v-if="image">
      <img :src="`${base}${image.src}`" :alt="pick(image.alt)" />
      <figcaption>{{ pick(image.text) }}</figcaption>
    </figure>
    <div class="viewer__tools">
      <button v-if="images.length > 1" type="button" :aria-label="t('story.previous')" @click="move(-1)">←</button>
      <button type="button" autofocus @click="index = null">{{ t('story.close') }}</button>
      <button v-if="images.length > 1" type="button" :aria-label="t('story.next_image')" @click="move(1)">→</button>
    </div>
  </dialog>
</template>

<style scoped>
.viewer {
  width: min(96vw, 90rem);
  max-width: none;
  max-height: 96vh;
  padding: 0;
  border: 0;
  background: transparent;
  color: #f3f7ff;
  text-align: center;
}

.viewer::backdrop {
  background: rgb(2 6 16 / 0.92);
}

figure {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  margin: 0;
}

img {
  width: auto;
  height: auto;
  max-height: calc(96vh - 8rem);
  border-radius: 0.5rem;
}

figcaption {
  max-width: 40rem;
  font-size: 0.875rem;
}

.viewer__tools {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  padding-top: var(--space-4);
}

button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding-inline: var(--space-4);
  border: 1px solid rgb(255 255 255 / 0.35);
  border-radius: var(--radius-pill);
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}

button:hover {
  background: rgb(255 255 255 / 0.12);
}
</style>
