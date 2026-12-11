'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

/** Lenis smooth scrolling for the whole site (skipped for reduced motion). */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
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
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      // let scroll-pinned elements update in this same frame (scroll events arrive a frame late)
      window.dispatchEvent(new Event('lenis-frame'))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll-to', onScrollTo)
      lenis.destroy()
    }
  }, [])
  return null
}
