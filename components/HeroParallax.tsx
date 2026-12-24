'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import PikachuPet from './PikachuPet'

/**
 * Landing hero: the landing painting split into four depth layers
 * (sky → bushes → me + rock + hill → foreground grass), moved at
 * different rates by the pointer and by scroll. The foreground grass
 * sways, the nearest daisies nod, and loose grass drifts on the wind.
 *
 * Layers live in /public/images/parallax and share the painting's
 * 2130×1198 frame, so they line up exactly when stacked.
 */

const ART_W = 2130
const ART_H = 1198

// depth: 0 = infinitely far, 1 = nearest layer (drives the pointer parallax)
// rise: how fast the layer climbs on screen per px scrolled (1 = scrolls with the page)
const LAYERS = [
  { src: '/images/parallax/l4-sky.webp', depth: 0.06, rise: 0.1, alt: '' },
  { src: '/images/parallax/l3-bushes.webp', depth: 0.22, rise: 0.3, alt: '' },
  {
    src: '/images/parallax/l2-hill.webp',
    depth: 0.5,
    rise: 0.6,
    alt: 'Shubham sitting cross-legged on a rock in a sunlit meadow, working on a laptop',
  },
] as const

const FOREGROUND = { src: '/images/parallax/l1-foreground.webp', depth: 1, rise: 1 }

// Near daisies cut from the foreground (pixel boxes in the 2130×1198 art)
const FLOWERS = [
  { src: '/images/parallax/flower-0.webp', x: 2074, y: 937, w: 56, h: 80, dur: 4.2, delay: -0.4 },
  { src: '/images/parallax/flower-1.webp', x: 1781, y: 950, w: 89, h: 71, dur: 3.6, delay: -1.3 },
  { src: '/images/parallax/flower-2.webp', x: 1974, y: 1010, w: 79, h: 62, dur: 4.6, delay: -2.1 },
  { src: '/images/parallax/flower-3.webp', x: 753, y: 1036, w: 90, h: 78, dur: 3.9, delay: -0.9 },
  { src: '/images/parallax/flower-4.webp', x: 1029, y: 1137, w: 78, h: 61, dur: 4.4, delay: -2.8 },
]

/** One full-size layer: AVIF where supported (half the bytes), else the WebP. */
function Layer({ src, alt }: { src: string; alt: string }) {
  return (
    <picture>
      <source srcSet={src.replace('.webp', '.avif')} type="image/avif" />
      <img src={src} alt={alt} width={ART_W} height={ART_H} loading="eager" decoding="sync" fetchPriority="high" draggable={false} className="absolute inset-0 h-full w-full select-none" />
    </picture>
  )
}

const POINTER_PX = 34 // max horizontal travel of the nearest layer

const pct = (v: number, of: number) => `${(v / of) * 100}%`

export default function HeroParallax() {
  const heroRef = useRef<HTMLElement>(null)
  const skyRef = useRef<HTMLDivElement>(null)
  const bushRef = useRef<HTMLDivElement>(null)
  const hillRef = useRef<HTMLDivElement>(null)
  const fgRef = useRef<HTMLDivElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // ---- parallax: pointer + scroll, eased in one rAF loop
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    const layers = [
      { el: skyRef.current, d: LAYERS[0].depth, r: LAYERS[0].rise },
      { el: bushRef.current, d: LAYERS[1].depth, r: LAYERS[1].rise },
      { el: hillRef.current, d: LAYERS[2].depth, r: LAYERS[2].rise },
      { el: fgRef.current, d: FOREGROUND.depth, r: FOREGROUND.rise },
    ]
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0, s: 0 }
    let visible = true
    let raf = 0

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onLeave = () => {
      target.x = 0
      target.y = 0
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const pin = hero.offsetHeight
      const s = Math.min(Math.max(window.scrollY, 0), pin)
      cur.x += (target.x - cur.x) * 0.06
      cur.y += (target.y - cur.y) * 0.06
      cur.s += (s - cur.s) * 0.2

      layers.forEach(({ el, d, r }) => {
        if (!el) return
        const tx = -cur.x * POINTER_PX * d
        const ty = -cur.y * POINTER_PX * 0.35 * d + cur.s * (1 - r)
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`
      })
      if (cueRef.current) cueRef.current.style.opacity = String(Math.max(0, 1 - cur.s / (pin * 0.12)))
    }

    // The text is held still on screen: cancel the page scroll exactly (no easing),
    // in the same frame the scroll position changes.
    const pinText = () => {
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(0, ${Math.max(0, window.scrollY).toFixed(2)}px, 0)`
      }
    }
    pinText()
    window.addEventListener('scroll', pinText, { passive: true })
    window.addEventListener('lenis-frame', pinText)

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(hero)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('scroll', pinText)
      window.removeEventListener('lenis-frame', pinText)
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // ---- loose grass + seeds carried on the wind
  useEffect(() => {
    const canvas = canvasRef.current
    const hero = heroRef.current
    if (!canvas || !hero) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    type Bit = {
      x: number; y: number; vx: number; vy: number; rot: number; vr: number
      len: number; w: number; phase: number; kind: 'blade' | 'seed'; color: string; alpha: number
    }
    const BLADE = ['#7fb83a', '#9ccc4a', '#5f9a2e', '#b6d86a']
    let W = 0, H = 0, dpr = 1
    let bits: Bit[] = []

    const spawn = (initial: boolean): Bit => {
      const kind: Bit['kind'] = Math.random() < 0.35 ? 'seed' : 'blade'
      return {
        x: initial ? Math.random() * W : -40 - Math.random() * W * 0.3,
        y: H * (0.35 + Math.random() * 0.6),
        vx: 0.35 + Math.random() * 0.75,
        vy: -0.08 - Math.random() * 0.18,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.04,
        len: kind === 'blade' ? 9 + Math.random() * 12 : 2 + Math.random() * 1.6,
        w: kind === 'blade' ? 1.6 + Math.random() * 1.4 : 0,
        phase: Math.random() * Math.PI * 2,
        kind,
        color: kind === 'blade' ? BLADE[(Math.random() * BLADE.length) | 0] : '#fffbe6',
        alpha: kind === 'blade' ? 0.55 + Math.random() * 0.35 : 0.5 + Math.random() * 0.4,
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = hero.clientWidth
      H = hero.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(34, Math.max(14, W / 48)))
      bits = Array.from({ length: count }, () => spawn(true))
    }

    let raf = 0
    let visible = true
    let t = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      t += 1
      ctx.clearRect(0, 0, W, H)
      const gust = 0.75 + 0.45 * Math.sin(t / 240) // slow breathing wind
      for (let i = 0; i < bits.length; i++) {
        const b = bits[i]
        b.x += b.vx * gust
        b.y += b.vy + Math.sin(t / 50 + b.phase) * 0.22
        b.rot += b.vr * gust
        if (b.x > W + 40 || b.y < -40) {
          bits[i] = spawn(false)
          continue
        }
        // fade in from the left edge, out near the top
        const edge = Math.min(1, (b.x + 40) / 120, b.y / (H * 0.25))
        ctx.globalAlpha = Math.max(0, b.alpha * edge)
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rot)
        if (b.kind === 'blade') {
          const L = b.len
          const flex = Math.sin(t / 30 + b.phase) * 2.2
          ctx.fillStyle = b.color
          ctx.beginPath()
          ctx.moveTo(-L / 2, 0)
          ctx.quadraticCurveTo(0, -b.w + flex * 0.4, L / 2, flex * 0.25)
          ctx.quadraticCurveTo(0, b.w * 0.5 + flex * 0.4, -L / 2, 0)
          ctx.fill()
        } else {
          ctx.fillStyle = b.color
          ctx.beginPath()
          ctx.arc(0, 0, b.len, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha *= 0.5
          ctx.strokeStyle = b.color
          ctx.lineWidth = 0.6
          for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2
            ctx.beginPath()
            ctx.moveTo(0, 0)
            ctx.lineTo(Math.cos(a) * b.len * 2.6, Math.sin(a) * b.len * 2.6)
            ctx.stroke()
          }
        }
        ctx.restore()
      }
      ctx.globalAlpha = 1
    }

    const ro = new ResizeObserver(resize)
    ro.observe(hero)
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(hero)
    resize()
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <section
      ref={heroRef}
      aria-label="Introduction"
      className="hero-parallax relative h-svh min-h-[620px] w-full overflow-hidden bg-[#2f88e3]"
    >
      {/* The stage keeps the painting's aspect ratio and covers the hero,
          anchored so Shubham stays in frame on narrow screens. */}
      <div className="hero-stage absolute bottom-0">
        {/* L4 sky, L3 bushes */}
        {LAYERS.slice(0, 2).map((l, i) => (
          <div key={l.src} ref={i === 0 ? skyRef : bushRef} className="absolute inset-0 will-change-transform">
            <Layer src={l.src} alt={l.alt} />
          </div>
        ))}
      </div>

      {/* Name stays put on screen; the rising hill and grass slide over it */}
      <div ref={titleRef} className="absolute inset-x-0 top-[16svh] z-[1] will-change-transform">
        <div className="mx-auto max-w-[96rem] px-6 sm:px-12 md:px-20 lg:px-24">
          <div className="max-w-2xl text-left">
            <p data-hero="item" className="mb-5 flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.4em] text-white/85">
              <span className="h-px w-10 bg-white/60" />
              Software Engineer
            </p>
            <h1 data-hero="title" className="text-4xl sm:text-6xl md:text-7xl tracking-tight text-white drop-shadow-[0_4px_24px_rgba(10,40,100,0.35)] font-cinzel-decorative">
              Shubham KondhalKaR
            </h1>
            <div data-hero="item" className="mt-10">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-white/70 bg-white/10 px-8 py-3.5 text-xs sm:text-sm uppercase tracking-[0.35em] text-white backdrop-blur-[2px] transition-colors duration-500 hover:bg-white hover:text-slate-900"
              >
                Resume
                <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stage absolute bottom-0 z-[2] pointer-events-none">
        {/* L2 me + rock + hill */}
        <div ref={hillRef} className="absolute inset-0 will-change-transform">
          <Layer src={LAYERS[2].src} alt={LAYERS[2].alt} />
          <PikachuPet />
        </div>
      </div>

      {/* loose grass drifting between the hill and the foreground */}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-[3] h-full w-full pointer-events-none" />

      <div className="hero-stage absolute bottom-0 z-[4] pointer-events-none" aria-hidden="true">
        {/* L1 foreground grass + nodding daisies */}
        <div ref={fgRef} className="absolute inset-0 will-change-transform">
          <div className="hero-sway absolute inset-0">
            <Layer src={FOREGROUND.src} alt="" />
            {FLOWERS.map((f) => (
              <div
                key={f.src}
                className="hero-nod absolute"
                style={{
                  left: pct(f.x, ART_W),
                  top: pct(f.y, ART_H),
                  width: pct(f.w, ART_W),
                  height: pct(f.h, ART_H),
                  animationDuration: `${f.dur}s`,
                  animationDelay: `${f.delay}s`,
                }}
              >
                <Image src={f.src} alt="" fill unoptimized sizes="90px" draggable={false} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div ref={cueRef} className="absolute bottom-7 left-1/2 z-[5] -translate-x-1/2 flex flex-col items-center gap-3 text-white/85 pointer-events-none">
        <span className="text-[10px] uppercase tracking-[0.45em]">Scroll</span>
        <span className="hero-cue block h-10 w-px bg-white/70" />
      </div>
    </section>
  )
}
