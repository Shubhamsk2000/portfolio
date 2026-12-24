'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createScene, STAGE_DONE, STAGE_STARTS } from './skills/scene'

/** Each group adds one part of the balloon: basket, burner, envelope, flight. */
const groups = [
  {
    title: 'Core Languages',
    description: 'Strong foundation in systems programming, object-oriented concepts, and web languages.',
    skills: ['JavaScript (ES6+)', 'C++', 'SQL', 'Data Structures', 'OOP Concepts'],
  },
  {
    title: 'Backend & Data',
    description: 'Scalable server architecture, robust RESTful APIs, asynchronous queuing, and vector search.',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Authentication (JWT)', 'MongoDB', 'MySQL', 'Redis', 'BullMQ'],
  },
  {
    title: 'Frontend Development',
    description: 'Engineering responsive, smooth web interfaces with contemporary rendering and animation engines.',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'GSAP', 'HTML5', 'CSS3 / Modern CSS'],
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'Deploying serverless cloud architectures, automation, and command-line developer tooling.',
    skills: ['AWS (Lambda, S3)', 'Git & GitHub', 'Linux', 'Postman', 'Cloud Fundamentals', 'CI/CD'],
  },
]

const SOFTEN_MS = 110 // evens out coarse wheel steps
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const stageAt = (s: number) => STAGE_STARTS.findLastIndex((start) => s >= start)

const SkillSection = () => {
  const pinRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [active, setActive] = useState(0)

  // Scroll to the spot where a stage is complete.
  const goTo = (i: number) => {
    const pin = pinRef.current, sticky = stickyRef.current
    if (!pin || !sticky) return
    const travel = pin.offsetHeight - sticky.offsetHeight
    if (travel < 1) return
    const top = pin.getBoundingClientRect().top + window.scrollY + travel * STAGE_DONE[i]
    // SmoothScroll (Lenis) claims the event and animates; otherwise fall back to native smooth scrolling
    if (window.dispatchEvent(new CustomEvent('scroll-to', { detail: { top }, cancelable: true }))) {
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const pin = pinRef.current, sticky = stickyRef.current, area = areaRef.current, canvas = canvasRef.current
    if (!pin || !sticky || !area || !canvas) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let last = 0
    let at: number | null = null
    let shown = 0
    let box = { x: 0, y: 0, w: 1, h: 1 }

    const scene = createScene(canvas, () => { if (still) scene.draw(1, 0, box) })

    const measure = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const c = canvas.getBoundingClientRect(), a = area.getBoundingClientRect()
      canvas.width = Math.round(c.width * dpr)
      canvas.height = Math.round(c.height * dpr)
      box = { x: a.left - c.left, y: a.top - c.top, w: a.width, h: a.height }
      if (still) scene.draw(1, 0, box)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(sticky)
    ro.observe(area)

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(200, now - last)
      last = now
      const travel = pin.offsetHeight - sticky.offsetHeight
      const raw = clamp01(-pin.getBoundingClientRect().top / travel)
      at = at === null ? raw : at + (raw - at) * (1 - Math.exp(-dt / SOFTEN_MS))
      scene.draw(at, now / 1000, box)

      const stage = stageAt(at)
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleX(${clamp01((at! - STAGE_STARTS[i]) / (STAGE_DONE[i] - STAGE_STARTS[i])).toFixed(4)})`
      })
      if (stage !== shown) {
        shown = stage
        setActive(stage)
      }
    }

    // fetch the art shortly before it is needed, and only draw while on screen
    const early = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      early.disconnect()
      scene.load()
    }, { rootMargin: '150% 0px' })
    early.observe(pin)
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (!e.isIntersecting || still) return
      last = performance.now()
      at = null
      raf = requestAnimationFrame(frame)
    })
    seen.observe(pin)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      early.disconnect()
      seen.disconnect()
    }
  }, [])

  return (
    <section id="skills" className="bg-black text-white">
      <div ref={pinRef} className="skills-pin relative">
        <div ref={stickyRef} className="skills-stage sticky top-0 flex h-svh flex-col overflow-hidden">
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
          {/* keeps the text side dark, and the foot of the picture soft */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black to-transparent to-12% lg:hidden" />
          <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-black from-38% to-transparent to-55% lg:block" />

          <div className="z-10 flex min-h-0 flex-1 flex-col px-5 pb-5 pt-16 sm:px-12 max-lg:relative lg:justify-center lg:py-6 lg:pl-20 lg:pr-[58%] xl:pl-24">
            <div data-motion="rise" className="mb-3 inline-flex items-center gap-2">
              <span className="h-px w-6 bg-zinc-500" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">Capabilities // Technical Arsenal</span>
            </div>
            <h2 data-motion="title" className="font-cinzel-decorative text-3xl font-bold tracking-tight sm:text-4xl xl:text-5xl">
              Skills & Expertise
            </h2>

            {/* where the balloon sits */}
            <div ref={areaRef} className="skills-area my-3 min-h-0 flex-1 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[42%] lg:right-0 lg:my-0" />

            <ul className="flex flex-col gap-2 lg:mt-8 lg:min-h-[27rem] lg:gap-3 [@media(max-height:760px)]:lg:mt-5 [@media(max-height:760px)]:lg:min-h-[22rem] [@media(max-height:760px)]:lg:gap-2">
              {groups.map(({ title, description, skills }, i) => {
                const on = i === active
                return (
                  <li
                    key={title}
                    className={`relative overflow-hidden rounded-2xl border transition-colors duration-500 ${on ? 'border-white/50 bg-[#111113]/95' : 'border-white/15 bg-black/85 hover:border-white/35'}`}
                  >
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={on ? 'step' : undefined}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white lg:px-6 lg:py-4 [@media(max-height:760px)]:lg:py-2.5"
                    >
                      <h3 className={`text-base font-medium tracking-tight transition-colors duration-500 lg:text-lg ${on ? 'text-white' : 'text-zinc-400'}`}>{title}</h3>
                      <span className={`font-mono text-xs transition-colors duration-500 ${on ? 'text-zinc-300' : 'text-zinc-500'}`}>{String(i + 1).padStart(2, '0')}</span>
                    </button>
                    <div className={`skills-body grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <p className="hidden max-w-md px-6 pb-4 text-sm font-light leading-relaxed text-zinc-400 [@media(min-height:820px)]:lg:block">{description}</p>
                        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-5 pb-4 text-sm text-zinc-200 lg:gap-y-2 lg:px-6 lg:pb-5">
                          {skills.map((skill) => <li key={skill}>{skill}</li>)}
                        </ul>
                      </div>
                    </div>
                    <span
                      ref={(el) => { barRefs.current[i] = el }}
                      style={{ transform: 'scaleX(0)' }}
                      className={`absolute inset-x-5 bottom-0 h-px origin-left bg-[#ffb454] transition-opacity duration-500 motion-reduce:hidden lg:inset-x-6 ${on ? 'opacity-100' : 'opacity-0'}`}
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Problem Solving & Cloud Credential Banner */}
      <div className="mx-auto w-full max-w-[96rem] px-6 pb-24 pt-10 sm:px-12 md:px-20 lg:px-24">
        <div data-motion="rise" className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#0c0c0d] p-6 font-mono text-xs text-zinc-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#ffb454]" />
            <span className="font-semibold text-white">Competitive Mastery:</span>
            <span>LeetCode 350+ Solved (Rating 1568) • OCI Cloud Certified</span>
          </div>
          <span className="font-light text-zinc-500">Committed to engineering depth & continuous rigor.</span>
        </div>
      </div>
    </section>
  )
}

export default SkillSection
