import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { SkyScene } from '../scene/SkyScene'
import { useTheme } from './useTheme'

/** How many scroll steps it takes to get from the sky to the CV. */
export const DESCENT_STEPS = 6

const STEP_LOCK_MS = 750
const SWIPE_DISTANCE = 40

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)

/**
 * Runs the descent: creates the scene, feeds it the scroll position and turns every
 * wheel notch, swipe or arrow key into exactly one step of the descent.
 * `--p` (0 to 1) is also written on `stage` so the captions can follow it from CSS.
 */
export function useDescent(
  section: Ref<HTMLElement | null>,
  stage: Ref<HTMLElement | null>,
  canvas: Ref<HTMLCanvasElement | null>,
) {
  const { theme } = useTheme()
  const step = ref(0)

  let scene: SkyScene | null = null
  let observer: IntersectionObserver | null = null
  let locked = false
  let lockTimer = 0
  let touchStart = 0
  let shown = -1

  const bounds = () => {
    const element = section.value
    if (!element) return { top: 0, distance: 0 }
    const top = element.getBoundingClientRect().top + window.scrollY
    return { top, distance: Math.max(element.offsetHeight - window.innerHeight, 0) }
  }

  function progress() {
    const { top, distance } = bounds()
    return distance > 0 ? Math.min(Math.max((window.scrollY - top) / distance, 0), 1) : 1
  }

  function onFrame(value: number) {
    const rounded = Math.round(value * 1000) / 1000
    if (rounded === shown) return
    shown = rounded
    stage.value?.style.setProperty('--p', String(rounded))
    step.value = Math.round(rounded * DESCENT_STEPS)
  }

  function sync() {
    scene?.setProgress(progress())
  }

  /** Moves the page to a step of the descent. */
  function goTo(target: number) {
    const { top, distance } = bounds()
    const next = Math.min(Math.max(target, 0), DESCENT_STEPS)
    scrollTo(top + (next / DESCENT_STEPS) * distance)
  }

  function scrollTo(y: number) {
    window.scrollTo({ top: y, behavior: 'smooth' })
    locked = true
    window.clearTimeout(lockTimer)
    lockTimer = window.setTimeout(() => (locked = false), STEP_LOCK_MS)
  }

  /**
   * Is the page inside the descent, and can it still move in this direction? The descent
   * includes the way out of it: from the last step, one more step shows the next section.
   */
  function ownsScroll(direction: number) {
    const { top } = bounds()
    const end = top + (section.value?.offsetHeight ?? 0)
    const y = window.scrollY
    if (direction > 0) return y >= top - 2 && y < end - 2
    return y > top + 2 && y <= end + 2
  }

  function move(direction: number) {
    if (locked) return
    const { top, distance } = bounds()
    const y = window.scrollY
    if (direction > 0 && y >= top + distance - 2) return scrollTo(top + (section.value?.offsetHeight ?? 0))
    if (direction < 0 && y > top + distance + 2) return goTo(DESCENT_STEPS)
    goTo(Math.round(progress() * DESCENT_STEPS) + direction)
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || event.deltaY === 0) return
    const direction = Math.sign(event.deltaY)
    if (!ownsScroll(direction)) return
    event.preventDefault()
    move(direction)
  }

  function onKey(event: KeyboardEvent) {
    if (typing(event.target) || event.altKey || event.ctrlKey || event.metaKey) return
    const down = ['ArrowDown', 'PageDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)
    const up = ['ArrowUp', 'PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)
    if (!down && !up) return
    const direction = down ? 1 : -1
    if (!ownsScroll(direction)) return
    event.preventDefault()
    move(direction)
  }

  function onTouchStart(event: TouchEvent) {
    touchStart = event.touches[0]?.clientY ?? 0
  }

  function onTouchMove(event: TouchEvent) {
    const y = event.touches[0]?.clientY ?? touchStart
    const direction = touchStart - y > 0 ? 1 : -1
    if (ownsScroll(direction) && event.cancelable) event.preventDefault()
  }

  function onTouchEnd(event: TouchEvent) {
    const y = event.changedTouches[0]?.clientY ?? touchStart
    const delta = touchStart - y
    if (Math.abs(delta) < SWIPE_DISTANCE) return
    const direction = Math.sign(delta)
    if (ownsScroll(direction)) move(direction)
  }

  function onPointer(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    scene?.setPointer((event.clientX / window.innerWidth - 0.5) * 2, (event.clientY / window.innerHeight - 0.5) * 2)
  }

  const onResize = () => {
    scene?.resize()
    sync()
  }

  onMounted(() => {
    const element = section.value
    const surface = canvas.value
    if (!element || !surface) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.classList.add('has-js')
    if (!reduced) document.documentElement.classList.add('has-scene')

    scene = new SkyScene({
      canvas: surface,
      base: import.meta.env.BASE_URL,
      theme: theme.value,
      reduced,
      onFrame,
    })
    // With reduced motion the scene rests in its final state.
    scene.setProgress(reduced ? 1 : progress())
    if (reduced) {
      stage.value?.style.setProperty('--p', '1')
      step.value = DESCENT_STEPS
      window.addEventListener('resize', onResize)
      return
    }

    observer = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? scene?.start() : scene?.stop()))
    observer.observe(element)

    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
  })

  watch(theme, (value) => scene?.setTheme(value))

  onBeforeUnmount(() => {
    window.clearTimeout(lockTimer)
    observer?.disconnect()
    scene?.destroy()
    window.removeEventListener('scroll', sync)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('pointermove', onPointer)
    document.documentElement.classList.remove('has-scene')
  })

  return { step, goTo }
}
