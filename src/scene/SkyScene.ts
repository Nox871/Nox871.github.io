/**
 * The flight from the sky to the planet, drawn in a <canvas>.
 *
 * The camera moves forward along one axis. Everything has a real distance from the camera,
 * and its size on screen is K / distance, so things grow as we get closer:
 *  - clouds rush towards us, pass by the sides and fade out right before they reach the camera;
 *  - the planet grows and climbs out of the picture until it hangs over our heads;
 * Everything is drawn from `progress` (0 to 1), which follows the scroll with a little inertia.
 */

export type SceneTheme = 'light' | 'dark'
type RGB = [number, number, number]

interface Palette {
  top: RGB
  mid: RGB
  bottom: RGB
  haze: RGB
  shadow: RGB
  rim: RGB
}

const PALETTES: Record<SceneTheme, Palette> = {
  light: {
    top: [26, 138, 230],
    mid: [96, 196, 251],
    bottom: [216, 242, 255],
    haze: [255, 250, 242],
    shadow: [84, 124, 214],
    rim: [110, 170, 240],
  },
  dark: {
    top: [3, 6, 16],
    mid: [8, 16, 42],
    bottom: [20, 40, 96],
    haze: [46, 82, 156],
    shadow: [4, 10, 44],
    rim: [40, 80, 190],
  },
}

interface Cloud {
  radius: number
  angle: number
  swirl: number
  z: number
  width: number
  alpha: number
  flipped: boolean
}

interface Star {
  x: number
  y: number
  size: number
  phase: number
}

interface SceneImages {
  planetLight?: HTMLImageElement
  planetDark?: HTMLImageElement
  cloudLight?: HTMLImageElement
  cloudNight?: HTMLImageElement
}

export interface SceneOptions {
  canvas: HTMLCanvasElement
  base: string
  theme: SceneTheme
  /** Draw a single still frame instead of animating. */
  reduced: boolean
  onFrame?: (progress: number) => void
}

const TAU = Math.PI * 2
const WORLD_DEPTH = 100
const PLANET_GAP = 0.35

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1)
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}
const smootherstep = (value: number) => {
  const t = clamp01(value)
  return t * t * t * (t * (t * 6 - 15) + 10)
}
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount
const mixColor = (from: RGB, to: RGB, amount: number): RGB => [
  lerp(from[0], to[0], amount),
  lerp(from[1], to[1], amount),
  lerp(from[2], to[2], amount),
]
const css = (color: RGB, alpha = 1) => `rgba(${color[0] | 0},${color[1] | 0},${color[2] | 0},${alpha})`

function seeded(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`could not load ${src}`))
    image.src = src
  })
}

export class SkyScene {
  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D
  private readonly options: SceneOptions

  private width = 1
  private height = 1
  private quality = 1
  private slowFrames = 0

  private target = 0
  private progress = 0
  private time = 0
  private themeMix: number
  private themeTarget: number
  private pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

  private running = false
  private frameId = 0
  private lastTime = 0

  private readonly clouds: Cloud[]
  private readonly stars: Star[]
  private readonly images: SceneImages = {}

  constructor(options: SceneOptions) {
    this.options = options
    this.canvas = options.canvas
    const context = this.canvas.getContext('2d', { alpha: false })
    if (!context) throw new Error('canvas 2d is not available')
    this.ctx = context
    this.themeTarget = options.theme === 'dark' ? 1 : 0
    this.themeMix = this.themeTarget

    const random = seeded(11)
    // They sit around the flight path, never on it, so the planet stays visible between them.
    this.clouds = Array.from({ length: 34 }, () => ({
      radius: 1.7 + random() * 3.6,
      angle: random() * TAU,
      swirl: (random() < 0.5 ? -1 : 1) * (0.01 + random() * 0.025),
      z: 9 + random() * 84,
      width: 1.3 + random() * 1.9,
      alpha: 0.65 + random() * 0.3,
      flipped: random() < 0.5,
    })).sort((a, b) => b.z - a.z)

    const starRandom = seeded(5)
    this.stars = Array.from({ length: 140 }, () => ({
      x: starRandom(),
      y: starRandom() * 0.85,
      size: 0.6 + starRandom() * 1.4,
      phase: starRandom() * TAU,
    }))

    this.resize()
    void this.loadAssets()
  }

  private async loadAssets() {
    const { base } = this.options
    const img = (name: string) => `${base}assets/img/${name}`
    const first = this.themeTarget === 1 ? 'dark' : 'light'
    const tasks: Array<Promise<void>> = []
    const set = (key: keyof SceneImages, src: string) =>
      loadImage(src)
        .then((image) => {
          this.images[key] = image
          this.requestStill()
        })
        .catch(() => undefined)

    // The picture for the current theme first, the other one when the browser is idle.
    tasks.push(set(first === 'dark' ? 'planetDark' : 'planetLight', img(`planet-${first}.webp`)))
    tasks.push(set(first === 'dark' ? 'cloudNight' : 'cloudLight', img(first === 'dark' ? 'cloud-night.webp' : 'cloud.webp')))
    await Promise.all(tasks)

    const later = () => {
      void set(first === 'dark' ? 'planetLight' : 'planetDark', img(`planet-${first === 'dark' ? 'light' : 'dark'}.webp`))
      void set(first === 'dark' ? 'cloudLight' : 'cloudNight', img(first === 'dark' ? 'cloud.webp' : 'cloud-night.webp'))
    }
    window.setTimeout(later, 1200)
  }

  setTheme(theme: SceneTheme) {
    this.themeTarget = theme === 'dark' ? 1 : 0
    this.requestStill()
  }

  setProgress(progress: number) {
    this.target = clamp01(progress)
    this.requestStill()
  }

  setPointer(x: number, y: number) {
    this.pointer.targetX = x
    this.pointer.targetY = y
  }

  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * this.quality
    const cssWidth = Math.max(this.canvas.clientWidth, 1)
    const cssHeight = Math.max(this.canvas.clientHeight, 1)
    this.width = Math.round(cssWidth * ratio)
    this.height = Math.round(cssHeight * ratio)
    if (this.canvas.width !== this.width || this.canvas.height !== this.height) {
      this.canvas.width = this.width
      this.canvas.height = this.height
      // Resizing wipes the canvas. Draw again right away so no black frame is ever shown.
      if (this.ctx) this.draw()
    }
    this.requestStill()
  }

  start() {
    if (this.running || this.options.reduced) return
    this.running = true
    this.lastTime = performance.now()
    this.frameId = requestAnimationFrame(this.frame)
  }

  stop() {
    this.running = false
    if (this.frameId) cancelAnimationFrame(this.frameId)
    this.frameId = 0
  }

  destroy() {
    this.stop()
  }

  /** With reduced motion there is no loop: every change draws one new frame. */
  private requestStill() {
    if (!this.options.reduced || this.frameId) return
    this.frameId = requestAnimationFrame(() => {
      this.frameId = 0
      this.progress = this.target
      this.themeMix = this.themeTarget
      this.draw()
      this.options.onFrame?.(this.progress)
    })
  }

  private frame = (now: number) => {
    const delta = Math.min((now - this.lastTime) / 1000, 0.1)
    this.lastTime = now
    this.time += delta

    const follow = 1 - Math.pow(0.0015, delta)
    this.progress += (this.target - this.progress) * follow
    if (Math.abs(this.target - this.progress) < 0.0003) this.progress = this.target
    this.pointer.x += (this.pointer.targetX - this.pointer.x) * follow
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * follow
    this.themeMix += (this.themeTarget - this.themeMix) * follow * 0.6
    if (Math.abs(this.themeTarget - this.themeMix) < 0.002) this.themeMix = this.themeTarget

    this.draw()
    this.options.onFrame?.(this.progress)
    this.adaptQuality(delta)

    if (this.running) this.frameId = requestAnimationFrame(this.frame)
  }

  /** If the device cannot keep up, draw fewer pixels instead of stuttering. */
  private adaptQuality(delta: number) {
    this.slowFrames = delta > 0.028 ? this.slowFrames + 1 : Math.max(this.slowFrames - 1, 0)
    if (this.slowFrames > 40 && this.quality > 0.62) {
      this.quality = Math.max(this.quality * 0.85, 0.62)
      this.slowFrames = 0
      this.resize()
    }
  }

  private draw() {
    const { ctx, width: W, height: H } = this
    const mix = this.themeMix
    const p = this.progress
    const palette = {
      top: mixColor(PALETTES.light.top, PALETTES.dark.top, mix),
      mid: mixColor(PALETTES.light.mid, PALETTES.dark.mid, mix),
      bottom: mixColor(PALETTES.light.bottom, PALETTES.dark.bottom, mix),
      haze: mixColor(PALETTES.light.haze, PALETTES.dark.haze, mix),
      shadow: mixColor(PALETTES.light.shadow, PALETTES.dark.shadow, mix),
      rim: mixColor(PALETTES.light.rim, PALETTES.dark.rim, mix),
    }

    // Camera and planet.
    const horizon = H * 0.6
    const focal = H * 8
    const planetEnd = (horizon - H * 0.27) / PLANET_GAP
    // The planet grows by the same factor with every scroll step, so each one feels like the same jump closer.
    const radiusStart = focal / WORLD_DEPTH
    const travel = lerp(p, smootherstep(p), 0.4)
    const radius = radiusStart * Math.pow(planetEnd / radiusStart, travel)
    const camera = WORLD_DEPTH - focal / radius
    const centerX = W / 2 + this.pointer.x * W * 0.012
    const planetY = horizon - radius * (1 + PLANET_GAP) + this.pointer.y * H * 0.008

    // Sky.
    const sky = ctx.createLinearGradient(0, 0, 0, H)
    sky.addColorStop(0, css(palette.top))
    sky.addColorStop(0.55, css(palette.mid))
    sky.addColorStop(1, css(palette.bottom))
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, H)

    const haze = ctx.createRadialGradient(centerX, horizon, 0, centerX, horizon, W * (0.55 + p * 0.3))
    haze.addColorStop(0, css(palette.haze, 0.38))
    haze.addColorStop(1, css(palette.haze, 0))
    ctx.fillStyle = haze
    ctx.fillRect(0, 0, W, H)

    if (mix > 0.02) this.drawStars(mix, p)

    this.drawPlanet(centerX, planetY, radius, palette, mix)
    this.drawClouds(centerX, horizon, focal, camera, mix)

    const vignette = ctx.createRadialGradient(W / 2, H * 0.55, Math.min(W, H) * 0.45, W / 2, H * 0.55, Math.max(W, H) * 0.85)
    vignette.addColorStop(0, 'rgba(0,0,0,0)')
    vignette.addColorStop(1, `rgba(2,10,30,${0.1 + mix * 0.2})`)
    ctx.fillStyle = vignette
    ctx.fillRect(0, 0, W, H)
  }

  private drawStars(mix: number, p: number) {
    const { ctx, width: W, height: H } = this
    const fade = mix * (1 - smoothstep(0.55, 0.95, p) * 0.7)
    for (const star of this.stars) {
      const twinkle = 0.55 + 0.45 * Math.sin(this.time * 0.9 + star.phase)
      ctx.globalAlpha = fade * twinkle
      ctx.fillStyle = '#eaf2ff'
      const size = star.size * (H / 760)
      ctx.fillRect(star.x * W, star.y * H, size, size)
    }
    ctx.globalAlpha = 1
  }

  private drawPlanet(x: number, y: number, radius: number, palette: Palette, mix: number) {
    const { ctx } = this
    if (y - radius > this.height * 1.2) return

    // Atmosphere glow behind the disc.
    const glow = ctx.createRadialGradient(x, y, radius * 0.92, x, y, radius * 1.32)
    glow.addColorStop(0, css(mixColor([150, 210, 255], [60, 110, 240], mix), 0.55))
    glow.addColorStop(1, css(mixColor([150, 210, 255], [60, 110, 240], mix), 0))
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(x, y, radius * 1.32, 0, TAU)
    ctx.fill()

    ctx.save()
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, TAU)
    ctx.clip()

    // The painting turns around its centre, the light on top stays still.
    const { planetLight, planetDark } = this.images
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(this.time * 0.04)
    if (planetLight && (mix < 1 || !planetDark)) {
      ctx.drawImage(planetLight, -radius, -radius, radius * 2, radius * 2)
    }
    if (planetDark && mix > 0.01) {
      ctx.globalAlpha = planetLight ? mix : 1
      ctx.drawImage(planetDark, -radius, -radius, radius * 2, radius * 2)
    }
    ctx.restore()
    ctx.globalAlpha = 1

    const shine = ctx.createRadialGradient(x - radius * 0.42, y - radius * 0.46, 0, x - radius * 0.42, y - radius * 0.46, radius * 0.95)
    shine.addColorStop(0, `rgba(255,247,234,${0.22 * (1 - mix * 0.5)})`)
    shine.addColorStop(1, 'rgba(255,247,234,0)')
    ctx.fillStyle = shine
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)

    const shade = ctx.createRadialGradient(x + radius * 0.6, y + radius * 0.66, 0, x + radius * 0.6, y + radius * 0.66, radius * 1.5)
    shade.addColorStop(0, css(palette.shadow, lerp(0.26, 0.62, mix)))
    shade.addColorStop(1, css(palette.shadow, 0))
    ctx.fillStyle = shade
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)

    const rim = ctx.createRadialGradient(x, y, radius * 0.6, x, y, radius)
    rim.addColorStop(0, css(palette.rim, 0))
    rim.addColorStop(1, css(palette.rim, lerp(0.16, 0.4, mix)))
    ctx.fillStyle = rim
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    ctx.restore()
  }

  private drawClouds(centerX: number, horizon: number, focal: number, camera: number, mix: number) {
    const { ctx, width: W, height: H } = this
    const sprites: Array<[HTMLImageElement | undefined, number]> = [
      [this.images.cloudLight, 1 - mix],
      [this.images.cloudNight, mix],
    ]
    for (const cloud of this.clouds) {
      const distance = cloud.z - camera
      if (distance < 5 || distance > 97) continue

      // Far clouds fade into the haze, near ones fade out just before they would touch the camera.
      const visibility = (1 - smoothstep(60, 96, distance)) * smoothstep(5.5, 16, distance) * cloud.alpha
      if (visibility < 0.02) continue

      const scale = focal / distance
      const angle = cloud.angle + cloud.swirl * this.time
      const parallax = this.pointer.x * W * 0.03 * Math.min(18 / distance, 1.6)
      const x = centerX + Math.cos(angle) * cloud.radius * scale + parallax
      const y = horizon - Math.sin(angle) * cloud.radius * scale * 0.82
      const size = cloud.width * scale
      if (x + size / 2 < 0 || x - size / 2 > W || y + size / 2 < 0 || y - size / 2 > H) continue

      for (const [image, weight] of sprites) {
        if (!image || weight < 0.01) continue
        ctx.globalAlpha = visibility * weight
        if (cloud.flipped) {
          ctx.save()
          ctx.translate(x, y)
          ctx.scale(-1, 1)
          ctx.drawImage(image, -size / 2, -size / 2, size, size)
          ctx.restore()
        } else {
          ctx.drawImage(image, x - size / 2, y - size / 2, size, size)
        }
      }
    }
    ctx.globalAlpha = 1
  }
}
