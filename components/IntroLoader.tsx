'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { gsap, INTRO_REVEAL, SplitText } from '@/lib/gsap'
import Sprig from './Sprig'

/**
 * Opening screen, on a full load of the home page only: black → Sprig draws itself in and looks
 * around as the name rises on either side → the halves glide together → the letters roll away and
 * the black parts like a pair of liquid curtains.
 *
 * Lives in the root layout, so it never replays on client-side navigation.
 * Click / tap / any key fast-forwards. The curtains wait only for the hero pictures (up to MAX_WAIT).
 * Styles are under "Intro loader" in globals.css; SiteMotion plays the hero on INTRO_REVEAL.
 */

const MAX_WAIT = 2500 // ms: open even if images are still loading
const FONT_WAIT = 600
const PACE = 2.2 // speed of the drawn sequence (1 = the original 4.7 seconds)
const OUTRO_PACE = 1.25

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export default function IntroLoader({ year }: { year: string }) {
  const pathname = usePathname()
  const [active, setActive] = useState(pathname === '/')
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return // not the home page

    const html = document.documentElement
    const $ = gsap.utils.selector(root)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false
    const finish = () => setActive(false)
    let intro: gsap.core.Timeline | null = null

    html.style.overflow = 'hidden'
    root.style.animation = 'none' // the script is running: drop the CSS failsafe

    let skipping = false
    let resolveSkip = () => {}
    const skipped = new Promise<void>((r) => { resolveSkip = r })
    const skip = () => {
      skipping = true
      intro?.timeScale(6)
      resolveSkip()
    }
    root.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)

    const heroImages = [...document.querySelectorAll<HTMLImageElement>('.hero-stage img[loading="eager"]')]
    const heroLoaded = Promise.allSettled(heroImages.map((img) => img.decode()))
    const ready = Promise.race([heroLoaded, sleep(MAX_WAIT), skipped])

    const reveal = () => {
      html.style.overflow = ''
      window.dispatchEvent(new Event(INTRO_REVEAL))
    }
    const ctx = gsap.context(() => {})

    const buildIntro = () => {
      const [left] = $('.intro-left')
      const [right] = $('.intro-right')
      const [gap] = $('.intro-gap')
      const L = left.offsetWidth, R = right.offsetWidth, G = gap.offsetWidth
      const space = parseFloat(getComputedStyle(right).fontSize) * 0.4
      // how far each half travels so the joined name ends up centred
      const dl = (G + L - space - R) / 2
      const dr = (L + space - R - G) / 2

      const nameL = SplitText.create($('.intro-left .intro-name > span'), { type: 'chars', aria: 'none' })
      const nameR = SplitText.create($('.intro-right .intro-name > span'), { type: 'chars', aria: 'none' })
      const look = (x: number, y = 0) => ({ x, y, duration: 0.45, ease: 'power3.inOut' })

      gsap.set($('.intro-row'), { visibility: 'visible' })
      gsap.set([nameL.chars, nameR.chars, $('.intro-year > span')], { yPercent: 130 })
      gsap.set($('.sprig-eye'), { scaleY: 0, transformOrigin: '50% 50%' })

      const blink = () =>
        gsap.timeline()
          .to($('.sprig-eye'), { scaleY: 0.08, duration: 0.09, ease: 'power2.in' })
          .to($('.sprig-eye'), { scaleY: 1, duration: 0.2, ease: 'power2.out' })

      return gsap.timeline({ defaults: { ease: 'power4.out' } })
        // Sprig draws itself and opens its eyes
        .from($('.sprig-line'), { drawSVG: '50% 50%', opacity: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.04 }, 0)
        .to($('.sprig-eye'), { scaleY: 1, duration: 0.4, ease: 'back.out(2)' }, 0.85)
        .fromTo($('.sprig-leaves'), { rotation: -4, svgOrigin: '100 64' }, { rotation: 4, duration: 0.9, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 0.5)
        // looks right as the surname rises...
        .to($('.sprig-pupil'), look(6, 1), 1.2)
        .to($('.sprig-face'), look(6), 1.22)
        .to(nameR.chars, { yPercent: 0, duration: 0.9, stagger: 0.03 }, 1.3)
        .to($('.intro-right .intro-year > span'), { yPercent: 0, duration: 0.8 }, 1.4)
        // ...then left for the first name
        .to($('.sprig-pupil'), look(-6, 1), 1.95)
        .to($('.sprig-face'), look(-6), 1.97)
        .add(blink(), 2.02)
        .to(nameL.chars, { yPercent: 0, duration: 0.9, stagger: { each: 0.03, from: 'end' } }, 2.05)
        .to($('.intro-left .intro-year > span'), { yPercent: 0, duration: 0.8 }, 2.15)
        // back to you, a blink, and it ducks out while the halves close in
        .to($('.sprig-pupil'), look(0), 2.75)
        .to($('.sprig-face'), look(0), 2.77)
        .add(blink(), 3.05)
        .to($('.intro-pet'), { y: 26, scale: 0.8, opacity: 0, duration: 0.6, ease: 'power3.in' }, 3.3)
        .to(left, { x: dl, duration: 1.1, ease: 'expo.inOut' }, 3.4)
        .to(right, { x: dr, duration: 1.1, ease: 'expo.inOut' }, 3.4)
        // the year closes up completely: (20 26) → (2026)
        .to($('.intro-left .intro-year'), { x: space / 2, duration: 1.1, ease: 'expo.inOut' }, 3.4)
        .to($('.intro-right .intro-year'), { x: -space / 2, duration: 1.1, ease: 'expo.inOut' }, 3.4)
        .to({}, { duration: 0.25 })
    }

    const buildOutro = () => {
      const [path] = $('.intro-curtain path')
      // How far the curtains have parted, in % of the screen height, at the middle and at the sides.
      // The middle leads and the sides trail behind it, which bends the edges like liquid.
      const open = { mid: 0, side: 0 }
      const draw = () => {
        const c = 2 * open.mid - open.side // control point, so the curve passes through `mid`
        path.setAttribute(
          'd',
          `M0 0H100V${50 - open.side}Q50 ${50 - c} 0 ${50 - open.side}Z` +
          `M0 100H100V${50 + open.side}Q50 ${50 + c} 0 ${50 + open.side}Z`,
        )
      }
      return gsap.timeline()
        .to($('.intro-name > span > *, .intro-year > span'), { yPercent: -130, duration: 0.7, ease: 'power3.in', stagger: 0.012 }, 0)
        .call(reveal, undefined, 0.62)
        .to(open, { mid: 51, duration: 1.35, ease: 'expo.inOut', onUpdate: draw }, 0.35)
        .to(open, { side: 51, duration: 1.35, ease: 'expo.inOut', onUpdate: draw }, 0.52)
    }

    const run = async () => {
      await Promise.race([document.fonts.ready, sleep(FONT_WAIT)])
      if (cancelled) return

      if (reduce) {
        gsap.set($('.intro-row'), { visibility: 'visible' })
        await Promise.all([ready, Promise.race([sleep(900), skipped])])
        if (cancelled) return
        reveal()
        ctx.add(() => gsap.to(root, { opacity: 0, duration: 0.4, onComplete: finish }))
        return
      }

      ctx.add(() => { intro = buildIntro() })
      intro!.timeScale(skipping ? 6 : PACE)
      await Promise.all([intro!.then(), ready])
      if (cancelled) return
      ctx.add(() => { buildOutro().timeScale(OUTRO_PACE).eventCallback('onComplete', finish) })
    }
    run()

    return () => {
      cancelled = true
      ctx.revert()
      root.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
      html.style.overflow = ''
    }
  }, [])

  if (!active) return null

  return (
    <div ref={rootRef} className="intro" data-lenis-prevent aria-hidden="true">
      <noscript>
        <style>{`.intro { display: none }`}</style>
      </noscript>
      <svg className="intro-curtain" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path fill="#070707" d="M0 0H100V100H0Z" />
      </svg>
      <div className="intro-row">
        <div className="intro-half intro-left">
          <span className="intro-mask intro-year"><span>({year.slice(0, 2)}</span></span>
          <span className="intro-mask intro-name"><span>Shubham</span></span>
        </div>
        <div className="intro-gap">
          <Sprig className="intro-pet" />
        </div>
        <div className="intro-half intro-right">
          <span className="intro-mask intro-year"><span>{year.slice(2)})</span></span>
          <span className="intro-mask intro-name"><span>KondhalKaR</span></span>
        </div>
      </div>
    </div>
  )
}
