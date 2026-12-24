/**
 * The engraved balloon of the Skills section, drawn on a canvas as one camera move.
 * The artwork comes from scripts/draw-balloon.mjs, which uses the same coordinates:
 * the envelope is centred on 0,0 and the ground lies at y = 655.
 */

/** name: [x, y, width, height] of each layer. Keep in step with scripts/draw-balloon.mjs. */
const LAYERS = {
  'near-ground': [-330, 585, 660, 205],
  'far-ground': [-1100, 385, 2200, 400],
  rope: [-124, 630, 60, 34],
  stakes: [-76, 530, 152, 120],
  weave: [-70, 550, 140, 110],
  finish: [-86, 550, 172, 110],
  frame: [-66, 448, 132, 112],
  rig: [-86, 448, 172, 212],
  envelope: [-306, -306, 612, 750],
  moon: [-90, -90, 180, 180],
  'cloud-a': [-125, -80, 250, 150],
  'cloud-b': [-105, -70, 210, 130],
  'bank-back': [-1100, 600, 2200, 220],
  'bank-front': [-1100, 660, 2200, 260],
} as const
type Layer = keyof typeof LAYERS

/** What the camera frames in each stage: centre height, and the least width and height it must show. */
const SHOTS = [
  { y: 594, w: 250, h: 285 },
  { y: 527, w: 200, h: 306 },
  { y: 175, w: 660, h: 1050 },
  { y: 185, w: 1030, h: 1140 },
]
/** Scroll progress (0 to 1) at which each stage begins, and at which it is complete. */
export const STAGE_STARTS = [0, 0.22, 0.47, 0.73]
export const STAGE_DONE = [0.2, 0.45, 0.71, 1]

const AMBER = '#ffb454'
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const ramp = (s: number, a: number, b: number) => { const t = clamp01((s - a) / (b - a)); return t * t * (3 - 2 * t) }
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Half-width of the envelope at a height, along the same two curves the artwork is drawn from. */
const PROFILE = [[[0, -300], [172, -300], [300, -156], [300, 16]], [[300, 16], [300, 178], [128, 300], [46, 400]]].flatMap(([a, b, c, d]) =>
  Array.from({ length: 41 }, (_, i) => {
    const t = i / 40, u = 1 - t
    return [0, 1].map((n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n])
  }))
const radiusAt = (y: number) => {
  const i = PROFILE.findIndex((p) => p[1] >= y)
  if (i < 0) return 44
  if (i === 0) return 0
  const [r0, y0] = PROFILE[i - 1], [r1, y1] = PROFILE[i]
  return y1 === y0 ? r1 : mix(r0, r1, (y - y0) / (y1 - y0))
}

// fixed scatter of stars, in fractions of the canvas
const STARS = Array.from({ length: 170 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v) }
  return { x: r(1), y: r(2), size: 0.4 + r(3) ** 3 * 1.5, light: 0.35 + r(4) * 0.5, phase: r(5) * 6.3 }
})

export interface Frame { x: number; y: number; w: number; h: number } // where on the canvas the balloon should sit, in CSS px

export function createScene(canvas: HTMLCanvasElement, onReady: () => void) {
  const ctx = canvas.getContext('2d')
  const art = {} as Record<Layer, HTMLImageElement>
  let ready = false

  const load = () => Promise.all((Object.keys(LAYERS) as Layer[]).map(async (name) => {
    const img = new Image()
    img.src = `/images/skills/${name}.webp`
    await img.decode()
    art[name] = img
  })).then(() => { ready = true; onReady() }, () => {}) // without the art, the list still stands on its own

  const draw = (s: number, time: number, area: Frame) => {
    if (!ctx || !ready) return
    const dpr = canvas.width / canvas.clientWidth
    const W = canvas.clientWidth, H = canvas.clientHeight

    const woven = 0.12 + 0.88 * clamp01(s / 0.16)
    const finish = ramp(s, 0.14, 0.2)
    const frame = ramp(s, 0.24, 0.34)
    const fire = ramp(s, 0.34, 0.42)
    const inflate = ramp(s, 0.5, 0.69)
    const lift = ramp(s, 0.75, 0.98)
    const calm = ramp(s, 0.85, 1)

    // camera: zooming in equal ratios looks like one steady pull back
    const fit = SHOTS.map((v) => Math.min(area.w / v.w, area.h / v.h))
    let zoom = Math.log(fit[0]), look = SHOTS[0].y
    const moves = [ramp(s, 0.2, 0.32), ramp(s, 0.45, 0.66), ramp(s, 0.74, 0.96)]
    moves.forEach((t, i) => { zoom = mix(zoom, Math.log(fit[i + 1]), t) })
    const k = Math.exp(zoom)
    // the centre follows the zoom, so the basket stays in view on the way out
    const outK = clamp01((1 / k - 1 / fit[1]) / (1 / fit[2] - 1 / fit[1]))
    look = mix(mix(SHOTS[0].y, SHOTS[1].y, moves[0]), SHOTS[2].y, s > 0.45 ? outK : 0)
    look = mix(look, SHOTS[3].y, moves[2])
    const cx = area.x + area.w / 2, cy = area.y + area.h / 2 - look * k

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalAlpha = 1
    ctx.clearRect(0, 0, W, H)
    ctx.imageSmoothingQuality = 'high'

    // stars, slipping down a little as the balloon climbs
    ctx.fillStyle = '#fff'
    const horizon = cy + (625 + lift * 900) * k
    for (const star of STARS) {
      const x = star.x * W, y = ((star.y + lift * 0.12 * star.size) % 1) * H
      if (y > horizon) continue
      ctx.globalAlpha = star.light * (0.8 + 0.2 * Math.sin(time * 0.9 + star.phase))
      const r = star.size
      if (r > 1.35) {
        const l = r * 2.4, q = r * 0.4
        ctx.beginPath()
        ctx.moveTo(x, y - l); ctx.lineTo(x + q, y - q); ctx.lineTo(x + l, y); ctx.lineTo(x + q, y + q)
        ctx.lineTo(x, y + l); ctx.lineTo(x - q, y + q); ctx.lineTo(x - l, y); ctx.lineTo(x - q, y - q)
        ctx.fill()
      } else ctx.fillRect(x - r / 2, y - r / 2, r, r)
    }

    const world = (dx = 0, dy = 0) => ctx.setTransform(k * dpr, 0, 0, k * dpr, (cx + dx * k) * dpr, (cy + dy * k) * dpr)
    /** Draws a layer; `from` and `to` keep only the part between two heights. */
    const put = (name: Layer, alpha = 1, from = -Infinity, to = Infinity) => {
      const [x, y, w, h] = LAYERS[name]
      const a = Math.max(y, from), b = Math.min(y + h, to)
      if (alpha <= 0.004 || b - a < 0.05) return
      const img = art[name], q = img.naturalHeight / h
      ctx.globalAlpha = alpha
      ctx.drawImage(img, 0, (a - y) * q, img.naturalWidth, (b - a) * q, x, a, w, b - a)
    }
    const stroke = (width: number, alpha: number, path: () => void) => {
      if (alpha <= 0.004) return
      ctx.globalAlpha = alpha
      ctx.strokeStyle = '#fff'
      ctx.lineCap = 'round'
      ctx.lineWidth = width
      ctx.beginPath()
      path()
      ctx.stroke()
    }

    // the sky above the clouds comes down to meet the balloon
    if (lift > 0) {
      const drift = Math.sin(time * 0.11) * 14
      world(430, -215 - (1 - lift) * 620); put('moon', lift)
      world(-372 + drift, 345 - (1 - lift) * 760); put('cloud-a', 0.75 * lift)
      world(415 - drift, 150 - (1 - lift) * 700); put('cloud-b', 0.6 * lift)
      world(drift * 0.6, (1 - lift) * 520); put('bank-back', 0.55 * lift)
    }

    // the ground: a close and a wide drawing, exchanged as the camera pulls back
    const wide = ramp(-zoom, -Math.log(mix(fit[2], fit[1], 0.45)), -Math.log(mix(fit[2], fit[1], 0.12)))
    if (lift < 1) {
      world(0, lift * 900)
      put('near-ground', 1 - wide)
      put('far-ground', wide * (1 - lift))
    }

    // a slow sway once it is flying
    const bob = Math.sin(time * 0.7) * 7 * calm, lean = Math.sin(time * 0.45) * 0.011 * calm
    const rig = () => { world(0, bob); ctx.rotate(lean) }

    // tethers, let go one after the other
    world()
    stroke(1, inflate * (1 - ramp(s, 0.735, 0.765)), () => { ctx.moveTo(-60, 566); ctx.lineTo(-210, 657) })
    stroke(1, inflate * (1 - ramp(s, 0.75, 0.78)), () => { ctx.moveTo(60, 566); ctx.lineTo(210, 657) })

    rig()
    if (inflate > 0) {
      // it rises line by line out of its mouth
      const top = 444 - 750 * inflate, r = radiusAt(top)
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(-400, 500)
      ctx.lineTo(-400, top)
      ctx.lineTo(-r, top)
      ctx.ellipse(0, top, r, r * 0.1, 0, Math.PI, Math.PI * 2)
      ctx.lineTo(400, top)
      ctx.lineTo(400, 500)
      ctx.clip()
      put('envelope')
      ctx.restore()
      stroke(1.4, inflate < 1 ? 1 : 0, () => ctx.ellipse(0, top, r, r * 0.1, 0, Math.PI, Math.PI * 2))
    }

    if (fire > 0) flames(ctx, fire, time)

    // the ropes to the balloon
    stroke(0.9, ramp(inflate, 0, 0.12), () => {
      for (const [a, b] of [[-52, -45], [-28, -26], [28, 26], [52, 45]]) { ctx.moveTo(a, 477); ctx.lineTo(b, 435) }
    })

    if (wide < 1) {
      const line = 647 - 84 * woven // the row being woven
      put('rope', 1 - wide)
      put('stakes', 1, 530 + 26 * finish, line)
      put('weave', 1, line)
      // the willow strand being woven in
      ctx.globalAlpha = 1
      const loose = clamp01((1 - woven) * 6)
      if (loose > 0) {
        ctx.fillStyle = '#fff'
        strand(ctx, 60, line + 1.5, loose)
      }
      put('frame', 1, 560 - 112 * frame)
      put('finish', finish)
    }
    put('rig', wide)

    // cut ropes trailing under the basket
    stroke(1.1, ramp(s, 0.76, 0.82), () => {
      for (const side of [-1, 1]) {
        const w = Math.sin(time * 1.1 + side) * 4
        ctx.moveTo(side * 57, 654)
        ctx.bezierCurveTo(side * 57 - 4 + w * 0.3, 674, side * 57 + 6 + w * 0.6, 690, side * 57 + w, 712)
      }
    })

    if (lift > 0) {
      world(-Math.sin(time * 0.09) * 20, (1 - lift) * 420)
      put('bank-front', lift)
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalAlpha = 1
  }

  return { load, draw }
}

/** One tapering cut of the burin through the given [x, y, thickness] points. */
function cut(ctx: CanvasRenderingContext2D, pts: [number, number, number][]) {
  const side = (o: number) => pts.map(([x, y, t], i): [number, number] => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)]
    const l = Math.hypot(bx - ax, by - ay) || 1
    return [x - ((by - ay) / l) * t * o, y + ((bx - ax) / l) * t * o]
  })
  ctx.beginPath()
  side(0.5).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  side(-0.5).reverse().forEach(([x, y]) => ctx.lineTo(x, y))
  ctx.fill()
}

function strand(ctx: CanvasRenderingContext2D, x: number, y: number, length: number) {
  cut(ctx, Array.from({ length: 28 }, (_, i): [number, number, number] => {
    const t = (i / 27) * length, u = 1 - t
    const at = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
    return [at(x, x + 34, x + 52, x + 90), at(y, Math.min(y - 6, 640), 640, 651) + Math.sin(t * 9) * 1.2 * t, 1.7 * (1 - t * 0.7)]
  }))
}

function flames(ctx: CanvasRenderingContext2D, power: number, time: number) {
  ctx.globalAlpha = Math.min(1, power * 2)
  for (const x of [-15, 15]) {
    const gust = 1 + 0.07 * Math.sin(time * 7 + x) + 0.05 * Math.sin(time * 11.3 + x * 2)
    for (let i = 0; i < 9; i++) {
      const u = (i - 4) / 4
      const h = 72 * (1 - u * u * 0.4) * (x < 0 ? 1 : 0.9) * gust * power
      ctx.fillStyle = Math.abs(u) < 0.3 ? '#fff3d6' : AMBER
      cut(ctx, Array.from({ length: 14 }, (_, j): [number, number, number] => {
        const t = j / 13
        return [
          x + u * 7.4 * (1 + 1.5 * t) * Math.pow(1 - t, 0.95) + Math.sin(t * 4.5 + x - time * 6) * 1.7 * t,
          453 - h * t,
          (0.25 + 1.7 * Math.sin(Math.PI * Math.min(1, t * 1.05))) * (1 - t * 0.35),
        ]
      }))
    }
  }
}
