<script setup lang="ts">
import { computed } from 'vue'
import { icon } from '../data/icons'

const props = defineProps<{ name: string }>()

const mark = computed(() => icon(props.name))
</script>

<template>
  <svg v-if="mark" class="icon" :viewBox="mark.box" aria-hidden="true" focusable="false">
    <path :d="mark.d" fill="currentColor" :fill-rule="mark.evenodd ? 'evenodd' : undefined" />
  </svg>
</template>

<style scoped>
.icon {
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
}
</style>
