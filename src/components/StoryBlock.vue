<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useLocale } from '../composables/useLocale'
import type { Block } from '../data/stories'
import type { ProjectImage } from '../data/types'
import ProjectDemo from './ProjectDemo.vue'
import GuidePreview from './GuidePreview.vue'
import ThreadBox from './ThreadBox.vue'

defineProps<{ block: Block; images?: ProjectImage[] }>()

const { t } = useI18n()
const { pick } = useLocale()
</script>

<template>
  <blockquote v-if="block.type === 'quote'" class="quote">
    <p>{{ pick(block.text) }}</p>
    <footer>{{ block.by }}, {{ t('story.inGame') }}</footer>
  </blockquote>

  <figure v-else-if="block.type === 'receipt'" class="receipt">
    <figcaption>{{ pick(block.title) }}</figcaption>
    <dl>
      <div v-for="(row, i) in block.rows" :key="i" :class="{ 'is-best': row.best }">
        <dt>{{ pick(row.label) }}</dt>
        <dd>{{ row.value }}</dd>
      </div>
    </dl>
    <p>{{ pick(block.note) }}</p>
  </figure>

  <div v-else-if="block.type === 'scope'" class="scope">
    <div>
      <h3>{{ t('story.kept') }}</h3>
      <ul>
        <li v-for="(item, i) in block.kept" :key="i">{{ pick(item) }}</li>
      </ul>
    </div>
    <div class="scope__out">
      <h3>{{ t('story.dropped') }}</h3>
      <ul>
        <li v-for="(item, i) in block.dropped" :key="i">{{ pick(item) }}</li>
      </ul>
    </div>
  </div>

  <div v-else-if="block.type === 'flow'" class="flow">
    <ul v-if="block.sources" class="flow__sources">
      <li v-for="source in block.sources" :key="source">{{ source }}</li>
    </ul>
    <ol class="flow__steps">
      <li v-for="(step, i) in block.steps" :key="i">{{ pick(step) }}</li>
    </ol>
  </div>

  <ThreadBox v-else-if="block.type === 'sprites'" :sprites="block.sprites" labels />

  <GuidePreview v-else-if="block.type === 'guide'" />

  <ProjectDemo v-else-if="block.type === 'demo' && images" :steps="images" />

  <div v-else-if="block.type === 'pending'" class="pending">
    <strong>{{ t('story.pending') }}</strong>
    <p>{{ pick(block.question) }}</p>
  </div>
</template>

<style scoped>
.quote {
  margin: 0;
  padding-left: var(--space-5);
  border-left: 3px solid var(--tone);
}

.quote p {
  margin: 0;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.75rem, 3.6vw, 2.75rem);
  line-height: 1.15;
}

.quote footer {
  margin-top: var(--space-3);
  font-size: 0.875rem;
  color: var(--text-muted);
}

.receipt {
  max-width: 28rem;
  margin: 0;
  padding: var(--space-5);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  font-variant-numeric: tabular-nums;
}

.receipt figcaption {
  padding-bottom: var(--space-3);
  border-bottom: 1px dashed var(--line);
  font-weight: 600;
}

.receipt dl {
  margin: 0;
}

.receipt dl div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-3);
  border-bottom: 1px dashed var(--line);
}

.receipt dd {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.receipt .is-best dd {
  color: color-mix(in srgb, var(--tone) 75%, var(--text));
}

.receipt p {
  margin: var(--space-3) 0 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.scope {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
}

.scope > div {
  padding: var(--space-5);
  border: 1px solid var(--tone);
  border-radius: 0.75rem;
}

.scope .scope__out {
  border: 1px dashed var(--line);
  color: var(--text-muted);
}

.scope h3 {
  margin: 0 0 var(--space-3);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
}

.scope ul {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 1.125rem;
}

.scope__out li {
  text-decoration: line-through;
}

.flow__sources {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0 0 var(--space-4);
  padding: 0;
  list-style: none;
}

.flow__sources li {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
}

/* A thread runs down the steps and ties them together. */
.flow__steps {
  margin: 0;
  padding: 0;
  list-style: none;
}

.flow__steps li {
  position: relative;
  padding: var(--space-3) 0 var(--space-3) var(--space-6);
  font-weight: 500;
}

.flow__steps li::before,
.flow__steps li::after {
  content: '';
  position: absolute;
  left: 0.375rem;
}

.flow__steps li::before {
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--tone);
}

.flow__steps li:first-child::before {
  top: 50%;
}

.flow__steps li:last-child::before {
  bottom: 50%;
}

.flow__steps li::after {
  top: 50%;
  width: 0.875rem;
  height: 0.875rem;
  margin: -0.4375rem 0 0 -0.375rem;
  background: var(--surface);
  border: 2px solid var(--tone);
  border-radius: 50%;
}

.pending {
  padding: var(--space-5);
  border: 2px dashed var(--line);
  border-radius: 0.75rem;
  color: var(--text-muted);
}

.pending strong {
  font-size: 0.875rem;
  color: var(--text);
}

.pending p {
  margin: var(--space-2) 0 0;
}
</style>
