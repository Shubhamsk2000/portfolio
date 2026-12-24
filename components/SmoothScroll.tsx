'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/** Lenis smooth scrolling for the whole site, on GSAP's clock (skipped for reduced motion). */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true }) // lerp, not duration: wheel ticks blend instead of restarting
    lenis.on('scroll', ScrollTrigger.update)
    // other components can ask for an animated scroll: window.dispatchEvent(new CustomEvent('scroll-to', { detail: { top }, cancelable: true }))
    const onScrollTo = (e: Event) => {
      e.preventDefault()
      const top = (e as CustomEvent<{ top: number }>).detail.top
      // ease in AND out (Lenis' default starts abruptly), and take longer for longer jumps
      lenis.scrollTo(top, {
        duration: Math.min(3, Math.max(1.4, Math.abs(top - window.scrollY) / 900)),
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
      })
    }
    window.addEventListener('scroll-to', onScrollTo)
    const loop = (time: number) => {
      lenis.raf(time * 1000)
      // let scroll-pinned elements update in this same frame (scroll events arrive a frame late)
      window.dispatchEvent(new Event('lenis-frame'))
    }
    gsap.ticker.add(loop)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(loop)
      gsap.ticker.lagSmoothing(500, 33)
      window.removeEventListener('scroll-to', onScrollTo)
      lenis.destroy()
    }
  }, [])
  return null
}
