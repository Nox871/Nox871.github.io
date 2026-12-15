import { ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

// Shared on purpose: every component sees the same theme.
const theme = ref<Theme>('dark')

function apply(next: Theme) {
  theme.value = next
  document.documentElement.dataset.theme = next
}

/** Light or dark mode. Dark until the visitor chooses otherwise. */
export function useTheme() {
  function setTheme(next: Theme) {
    apply(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked (private mode). The page keeps working without it.
    }
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  /** Runs in the browser only. The inline script in index.html already set the attribute. */
  function initTheme() {
    const current = document.documentElement.dataset.theme
    theme.value = current === 'dark' ? 'dark' : 'light'
  }

  return { theme, setTheme, toggleTheme, initTheme }
}
