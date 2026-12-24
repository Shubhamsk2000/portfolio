'use client'

import { usePathname } from 'next/navigation'
import { gsap, INTRO_REVEAL, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'

/**
 * Scroll and entrance motion for the whole site, driven by attributes so sections can stay
 * server components:
 *   data-motion="title"  heading: letters roll up out of a mask
 *   data-motion="rise"   block: floats up and fades in
 *   data-motion="group"  same, for each direct child, one after another
 *   data-motion="read"   text: words light up as you scroll through it
 *   data-motion="grow"   vertical line: draws downward with the scroll
 *   data-motion="drift"  picture: slow parallax
 * and the hero (data-hero="title" / "item"), which waits for the intro to open.
 * Skipped entirely for reduced motion.
 */
export default function SiteMotion() {
  const pathname = usePathname()

  useGSAP(
    (_, contextSafe) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s)

      // ---- headings
      all('[data-motion="title"]').forEach((el) => {
        SplitText.create(el, {
          type: 'words,lines,chars',
          mask: 'lines',
          linesClass: 'motion-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 135,
              duration: 1.1,
              ease: 'power4.out',
              stagger: { amount: Math.min(0.5, self.chars.length * 0.022) },
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }),
        })
      })

      // ---- blocks (opacity only, never visibility, so links stay reachable by keyboard)
      const blocks = [...all('[data-motion="rise"]'), ...all('[data-motion="group"]').flatMap((g) => [...g.children] as HTMLElement[])]
      // their own CSS hover transitions would fight the tween, so pause them until it is done
      gsap.set(blocks, { y: 56, opacity: 0, transition: 'none' })
      ScrollTrigger.batch(blocks, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity,transition' }),
      })

      // ---- scrubbed by the scroll
      all('[data-motion="read"]').forEach((el) => {
        SplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              opacity: 0.15,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 55%', scrub: 0.6 },
            }),
        })
      })
      all('[data-motion="grow"]').forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 } })
      })
      all('[data-motion="drift"]').forEach((el) => {
        gsap.fromTo(el, { yPercent: 9 }, { yPercent: -9, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // ---- hero entrance
      const title = document.querySelector<HTMLElement>('[data-hero="title"]')
      if (!title || !contextSafe) return
      const enter = contextSafe(() => {
        const split = SplitText.create(title, { type: 'words,lines,chars', mask: 'lines', linesClass: 'motion-line' })
        gsap.timeline({ onComplete: () => split.revert() })
          .fromTo('.hero-stage', { '--hero-zoom': 1.16 }, { '--hero-zoom': 1, duration: 2.4, ease: 'expo.out', clearProps: '--hero-zoom' }, 0)
          .from(split.chars, { yPercent: 135, duration: 1.3, ease: 'power4.out', stagger: 0.028 }, 0.35)
          .from('[data-hero="item"]', { y: 28, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, clearProps: 'transform,opacity' }, 0.75)
      })
      if (!document.querySelector('.intro')) {
        enter() // came back to the home page from another page
        return
      }
      window.addEventListener(INTRO_REVEAL, enter, { once: true })
      return () => window.removeEventListener(INTRO_REVEAL, enter)
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return null
}
