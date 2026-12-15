import { onBeforeUnmount, onMounted } from 'vue'

/**
 * After the hero, one wheel notch, swipe or arrow key moves to the next part of the page.
 * A part taller than the screen (the timeline) scrolls freely until its end.
 */

const STEPS = [
  { section: '#projects', content: '#projects > .container', top: true },
  // `content` is what has to be seen; the screen is placed around it.
  { section: '#about', content: '#about > .container' },
  { section: '#timeline', content: '#timeline > .container' },
  { section: '#skills', content: '#skills > .container' },
  // The last one rests at the very end of the page, footer included.
  { section: '#contact', content: '#contact > .container', last: true },
]

function parts() {
  return STEPS.map((step) => ({
    section: document.querySelector<HTMLElement>(step.section),
    content: document.querySelector<HTMLElement>(step.content),
    top: step.top ?? false,
    last: step.last ?? false,
  }))
}

const HEADER = 68
const EDGE = 24
const LOCK_MS = 800
/** Wheel events closer than this belong to the same gesture (trackpad momentum). */
const GESTURE_MS = 160
const SWIPE_DISTANCE = 40
/** How far an arrow key moves inside a tall part. */
const ARROW_PX = 120

interface Stop {
  /** Scroll position that shows the beginning of the part. */
  start: number
  /** Scroll position that shows its end. Equal to `start` when it fits on screen. */
  end: number
}

export function useSectionSteps() {
  let lockedUntil = 0
  let lastWheel = 0
  let touch = { x: 0, y: 0 }
  /** Where the current swipe leads; undefined until the finger first moves. */
  let swipe: number | null | undefined

  function measure(): Stop[] {
    const height = window.innerHeight
    const max = document.documentElement.scrollHeight - height
    const pageY = (element: Element) => element.getBoundingClientRect().top + window.scrollY

    return parts().flatMap((step) => {
      const { section, content } = step
      if (!section || !content) return []
      // The section padding is not content, so it is left out.
      const padding = parseFloat(getComputedStyle(content).paddingTop) || 0
      const top = pageY(content) + padding
      const bottom = pageY(content) + content.offsetHeight
      const footer = document.querySelector<HTMLElement>('footer')?.offsetHeight ?? 0
      if (step.last && section.offsetHeight + footer <= height + 24) return [{ start: max, end: max }]
      const free = height - HEADER
      const fits = bottom - top <= free - 8
      const centred = top - HEADER - Math.max(4, (free - (bottom - top)) / 2)
      // The first stop is where the hero hands over.
      const start = step.top ? pageY(section) : fits ? centred : top - HEADER - EDGE
      // A tall part ends with air under its last line, so nothing is left half read.
      const end = fits ? start : Math.max(start, bottom - height + EDGE * 2)
      return [{ start: Math.min(start, max), end: Math.min(end, max) }]
    })
  }

  /** Where one step in this direction leads, or null to leave the scroll to the browser. */
  function target(direction: number): number | null {
    const stops = measure()
    const first = stops[0]
    if (!first) return null
    const y = window.scrollY
    // The hero moves by itself.
    if (direction > 0 ? y < first.start - 2 : y <= first.start + 2) return null

    let index = 0
    stops.forEach((stop, i) => {
      if (stop.start <= y + 2) index = i
    })
    const current = stops[index]!

    if (direction > 0) {
      if (y < current.end - 2) return null
      return stops[index + 1]?.start ?? null
    }
    if (y > current.end + 2) return current.end
    if (y > current.start + 2) return current.end > current.start ? null : current.start
    return stops[index - 1]?.end ?? null
  }

  /** The end of the current tall part, if this much more scrolling would reach it. */
  function endAhead(distance: number): number | null {
    const y = window.scrollY
    const part = measure().find((stop) => y >= stop.start - 2 && y < stop.end - 2)
    return part && y + distance * 2 >= part.end ? Math.ceil(part.end) : null
  }

  function jump(y: number) {
    lockedUntil = performance.now() + LOCK_MS
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const enabled = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches

  function onWheel(event: WheelEvent) {
    const now = performance.now()
    const newGesture = now - lastWheel > GESTURE_MS
    lastWheel = now
    // The hero has already used this event.
    if (event.defaultPrevented || event.ctrlKey || event.deltaY === 0 || !enabled() || window.innerWidth < 960) return
    if (now < lockedUntil) return event.preventDefault()
    const y = target(Math.sign(event.deltaY))
    if (y === null) {
      // Free scroll inside a tall part never runs past its end into the next one.
      const end = event.deltaY > 0 ? endAhead(Math.abs(event.deltaY)) : null
      if (end !== null) {
        event.preventDefault()
        window.scrollTo({ top: end, behavior: 'smooth' })
      }
      return
    }
    event.preventDefault()
    // The tail of a long swipe stops at the edge instead of jumping on.
    if (newGesture) jump(y)
  }

  // The keys always scroll from here: left to the browser, caret browsing would move
  // a text cursor instead and drag the page along with it.
  function onKey(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !enabled()) return
    const focused = event.target instanceof HTMLElement ? event.target : null
    if (focused?.closest('input, textarea, select')) return
    // Space on a button or a link keeps its own meaning.
    if (event.key === ' ' && focused?.closest('a, button')) return
    const down = ['ArrowDown', 'PageDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)
    const up = ['ArrowUp', 'PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)
    if (!down && !up) return
    if (performance.now() < lockedUntil) return event.preventDefault()
    const direction = down ? 1 : -1
    const y = target(direction)
    if (y !== null) {
      event.preventDefault()
      return jump(y)
    }
    const first = measure()[0]
    if (!first || window.scrollY < first.start - 2) return
    event.preventDefault()
    const distance = event.key.startsWith('Arrow') ? ARROW_PX : window.innerHeight * 0.85
    const end = down ? endAhead(distance) : null
    if (end !== null) window.scrollTo({ top: end, behavior: 'smooth' })
    else window.scrollBy({ top: direction * distance, behavior: 'smooth' })
  }

  function onTouchStart(event: TouchEvent) {
    const finger = event.touches[0]
    if (!finger) return
    touch = { x: finger.clientX, y: finger.clientY }
    // Pinching and the open menu are left alone.
    const inHeader = event.target instanceof Element && event.target.closest('header')
    swipe = event.touches.length > 1 || inHeader ? null : undefined
  }

  function onTouchMove(event: TouchEvent) {
    const finger = event.touches[0]
    if (!finger || !enabled()) return
    if (swipe === undefined) {
      const dx = finger.clientX - touch.x
      const dy = touch.y - finger.clientY
      // The hero has already claimed the gesture, or it is a sideways one.
      const ours = !event.defaultPrevented && dy !== 0 && Math.abs(dy) >= Math.abs(dx)
      swipe = ours ? target(Math.sign(dy)) : null
    }
    if (swipe !== null && event.cancelable) event.preventDefault()
  }

  function onTouchEnd(event: TouchEvent) {
    const y = event.changedTouches[0]?.clientY ?? touch.y
    if (swipe === null || swipe === undefined || Math.abs(touch.y - y) < SWIPE_DISTANCE) return
    jump(swipe)
  }

  onMounted(() => {
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', onTouchEnd)
  })
}
