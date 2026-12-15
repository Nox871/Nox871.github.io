import { onMounted, ref } from 'vue'

const STORAGE_KEY = 'portfolio-greeting'
const POOL_SIZE = 5

/**
 * A greeting that changes on every visit: one of the general ones or the one for the
 * visitor's local time of day. It never repeats the previous one.
 * Before the page runs in the browser we do not know the hour, so the default is shown.
 */
export function useGreeting() {
  const greetingKey = ref('greeting.default')

  onMounted(() => {
    const hour = new Date().getHours()
    const timeKey = hour >= 5 && hour < 12 ? 'morning' : hour < 19 ? 'afternoon' : 'evening'
    const options = [...Array.from({ length: POOL_SIZE }, (_, index) => `pool[${index}]`), timeKey]

    let previous = ''
    try {
      previous = localStorage.getItem(STORAGE_KEY) ?? ''
    } catch {
      // Storage can be blocked (private mode). The greeting still varies.
    }

    const candidates = options.filter((option) => option !== previous)
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? 'pool[0]'
    greetingKey.value = `greeting.${chosen}`
    try {
      localStorage.setItem(STORAGE_KEY, chosen)
    } catch {
      // Same as above.
    }
  })

  return { greetingKey }
}
