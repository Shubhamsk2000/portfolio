'use client'

import { useEffect, useRef } from 'react'

/**
 * Pikachu sitting on the rock next to the boy. Mostly he just idles (tail sway, ear twitch, blink),
 * then now and then glances at the boy, then peeks at the laptop screen, then settles again.
 * Click = wave.
 *
 * Lives inside the hill layer, so it moves with the rock.
 * One sheet, loaded only after the page itself, /public/images/pet/pikachu.avif (or .webp) (15 cols × 4 rows of 228px cells), facing right (the boy
 * is on the left, so the sprite is mirrored). Rows: 0 idle (8), 1 look up at the boy (13),
 * 2 lean over to peek at the laptop (15), 3 wave (6).
 * Coordinates are in the painting's 2130×1198 pixel space (feet / seat position).
 */

const ART_W = 2130
const CELL = 205 // on-screen cell size, art px
const SPOT = { x: 1672, y: 708 }
const FEET = 222 / 228 // seat baseline inside a cell (fraction of height)

const SHEET = { url: '/images/pet/pikachu', cols: 15, rows: 4 }
const ANIMS = {
  idle: { row: 0, n: 8, ms: 150 },
  boy: { row: 1, n: 13, ms: 170 },
  laptop: { row: 2, n: 15, ms: 170 },
  wave: { row: 3, n: 6, ms: 150 },
} as const
type Anim = keyof typeof ANIMS

// calm routine: a few seconds of idling between each action
const ROUTINE: Anim[] = ['boy', 'laptop']
const IDLE_CYCLES = [3, 5] // idle loops (1.2s each) between actions

export default function PikachuPet() {
  const rootRef = useRef<HTMLDivElement>(null)
  const spriteRef = useRef<HTMLDivElement>(null)
  const clickRef = useRef<() => void>(() => {})

  useEffect(() => {
    const root = rootRef.current, sprite = spriteRef.current
    const stage = root?.parentElement
    if (!root || !sprite || !stage) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let anim: Anim = 'idle'
    let t0 = performance.now()
    let step = 0 // next ROUTINE action
    let idleLeft = 4
    let visible = true
    let raf = 0
    let last = ''

    const play = (a: Anim) => { anim = a; t0 = performance.now() }
    clickRef.current = () => { if (!reduce) play('wave') }
    // when an animation finishes: keep idling for a few loops, then do the next action
    const next = () => {
      if (anim === 'idle' && idleLeft > 0) { idleLeft--; play('idle'); return }
      if (anim === 'idle') { play(ROUTINE[step]); step = (step + 1) % ROUTINE.length; return }
      idleLeft = IDLE_CYCLES[0] + Math.floor(Math.random() * (IDLE_CYCLES[1] - IDLE_CYCLES[0] + 1))
      play('idle')
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const a = ANIMS[anim]
      let col = 0
      if (!reduce) {
        const f = Math.floor((now - t0) / a.ms)
        if (f >= a.n) { next(); return }
        col = f
      }

      const k = stage.clientWidth / ART_W
      const size = CELL * k
      // only touch the DOM when something changed (no per-frame style churn)
      const key = `${size.toFixed(1)}|${a.row}|${col}`
      if (key === last) return
      last = key
      root.style.width = root.style.height = `${size}px`
      root.style.transform = `translate3d(${((SPOT.x - CELL / 2) * k).toFixed(1)}px, ${((SPOT.y - CELL * FEET) * k).toFixed(1)}px, 0)`
      sprite.style.backgroundPosition = `${(col / (SHEET.cols - 1)) * 100}% ${(a.row / (SHEET.rows - 1)) * 100}%`
    }

    // the sheet is large and decorative: fetch it once everything else has arrived, then fade in
    let gone = false
    const loadSheet = async () => {
      for (const ext of ['avif', 'webp']) {
        const img = new Image()
        img.src = `${SHEET.url}.${ext}`
        try { await img.decode() } catch { continue }
        if (gone) return
        sprite.style.backgroundImage = `url(${img.src})`
        root.style.opacity = '1'
        return
      }
    }
    if (document.readyState === 'complete') loadSheet()
    else window.addEventListener('load', loadSheet, { once: true })

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(stage)
    raf = requestAnimationFrame(tick)
    return () => {
      gone = true
      window.removeEventListener('load', loadSheet)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} aria-hidden="true" className="absolute left-0 top-0 pointer-events-auto cursor-pointer opacity-0 transition-opacity duration-500" onClick={() => clickRef.current()}>
      {/* soft contact shadow on the rock */}
      <div
        className="pointer-events-none absolute left-[26%] top-[90%] h-[9%] w-[48%] rounded-[50%]"
        style={{ background: 'radial-gradient(ellipse at center, rgba(15,25,35,.7), rgba(15,25,35,0) 70%)', filter: 'blur(2px)' }}
      />
      <div
        className="absolute inset-0"
        style={{
          transform: 'scaleX(-1)', // face the boy
          // tone it toward the painting's softer palette so it sits in the scene
          filter: 'saturate(.9) brightness(.97) contrast(.97)',
        }}
      >
        <div
          ref={spriteRef}
          className="absolute inset-0"
          style={{
            backgroundSize: `${SHEET.cols * 100}% ${SHEET.rows * 100}%`,
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>
    </div>
  )
}
