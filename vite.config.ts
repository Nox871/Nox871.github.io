/// <reference types="vite-ssg" />
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// The site is published at https://nox871.github.io/, so the base path is "/".
export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    dirStyle: 'nested',
  },
})
