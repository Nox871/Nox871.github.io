<script setup lang="ts">
import { computed } from 'vue'
import { contactIcons, type ContactIcon } from '../data/contactIcons'

const props = defineProps<{ name: keyof typeof contactIcons }>()

const icon = computed<ContactIcon>(() => contactIcons[props.name])
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    :fill="icon.filled ? 'currentColor' : 'none'"
    :stroke="icon.filled ? 'none' : 'currentColor'"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icon.path" fill-rule="evenodd" />
  </svg>
</template>
