'use client'

import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

interface Step {
  label: string
  sub: string
}

interface Project {
  id: string
  title: string
  short?: string // for the list over the picture, if the title is long
  kind: string
  tagline: string
  description: string
  bullets: string[]
  tags: string[]
  highlight: string
  flow: Step[]
  image: { src: string; alt: string }
  accent: string // dots and step numbers in the details
  demoUrl?: string
  githubUrl: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: '01',
    title: 'PaperWise',
    kind: 'AI · RAG',
    tagline: 'AI-Powered RAG PDF Chat Web App',
    description:
      'Context-aware conversational intelligence over documents. Designed an asynchronous document ingestion pipeline and semantic vector search system for instant query answering.',
    bullets: [
      'Engineered an asynchronous document processing pipeline using Redis and BullMQ to drastically reduce ingestion latency.',
      'Integrated MongoDB Vector Search and LangChain for semantic retrieval and high-accuracy context injection.',
      'Constructed robust RESTful APIs handling document parsing, token management, and streaming response queries.',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB Vector Search', 'LangChain', 'Redis', 'BullMQ', 'Tailwind CSS'],
    highlight: 'Async Pipeline & Vector Search',
    flow: [
      { label: 'Upload PDF', sub: 'REST API · parsing' },
      { label: 'BullMQ worker', sub: 'Redis queue · async ingest' },
      { label: 'Embeddings', sub: 'LangChain · chunking' },
      { label: 'Vector search', sub: 'MongoDB · streamed answer' },
    ],
    image: { src: '/images/projects/paperwise.webp', alt: 'Illustration: pages of a document lifting off a night meadow towards the moon' },
    accent: '#4f46e5',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '02',
    title: 'DirectDrop',
    kind: 'WebRTC · P2P',
    tagline: 'Real-Time P2P File Sharing Application',
    description:
      'Full-stack peer-to-peer file sharing platform transferring data directly between browsers with zero intermediate server storage.',
    bullets: [
      'Built a WebRTC data channel pipeline with chunked multi-file streaming and per-file transfer progress tracking.',
      'Implemented an Express.js and Socket.io signaling server for STUN-based peer negotiation and connection coordination.',
      'Designed a responsive React UI for smooth file drag-and-drop, room management, and live connection states.',
    ],
    tags: ['React', 'Node.js', 'WebRTC', 'Socket.io', 'Express.js', 'Tailwind CSS'],
    highlight: 'WebRTC P2P & Socket.io Signaling',
    flow: [
      { label: 'Sender', sub: 'browser · file chunks' },
      { label: 'Signaling', sub: 'Express · Socket.io rooms' },
      { label: 'STUN negotiation', sub: 'ICE candidates' },
      { label: 'Receiver', sub: 'direct data channel' },
    ],
    image: { src: '/images/projects/directdrop.webp', alt: 'Illustration: parcels flying in an arc straight from one clifftop house to another' },
    accent: '#059669',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '03',
    title: 'Multithreaded Proxy Web Server',
    short: 'Proxy Web Server',
    kind: 'C++ · Systems',
    tagline: 'High-Concurrency C++ Systems Architecture',
    description:
      'A multithreaded TCP proxy server running on Linux, capable of serving concurrent client requests with an in-memory custom LRU cache.',
    bullets: [
      'Engineered with POSIX sockets and native threading to handle multiple simultaneous client requests efficiently.',
      'Implemented an LRU cache from scratch using STL data structures (std::unordered_map + std::list) to minimize network round-trips.',
      'Applied low-level systems programming and OS concepts to optimize socket multiplexing and buffer memory.',
    ],
    tags: ['C++', 'Linux', 'POSIX Sockets', 'Multithreading', 'LRU Cache', 'STL Data Structures'],
    highlight: 'Custom In-Memory LRU Cache',
    flow: [
      { label: 'Clients', sub: 'concurrent requests' },
      { label: 'Thread per request', sub: 'POSIX sockets' },
      { label: 'LRU cache', sub: 'unordered_map + list' },
      { label: 'Origin server', sub: 'fetched on cache miss' },
    ],
    image: { src: '/images/projects/proxy-server.webp', alt: 'Illustration: many glowing threads running through a single stone gate at sunset' },
    accent: '#b45309',
    githubUrl: 'https://github.com',
  },
]

const LAST = projects.length - 1
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const pad2 = (n: number) => String(n).padStart(2, '0')
const DESKTOP = '(min-width: 1024px)'

function Details({ project }: { project: Project }) {
  return (
    <div className="space-y-7">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">{project.highlight}</p>
        <p className="mt-3 text-xl font-medium leading-snug text-zinc-900 xl:text-2xl">{project.tagline}</p>
        <p className="mt-3 text-sm font-light leading-relaxed text-zinc-600 xl:text-base">{project.description}</p>
      </div>

      <ul className="space-y-3 text-sm font-light leading-relaxed text-zinc-600">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <ol className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-zinc-200 py-5" aria-label="How it works">
        {project.flow.map((step, i) => (
          <li key={step.label} className="flex items-start gap-3 leading-tight">
            <span className="font-mono text-[11px] leading-5" style={{ color: project.accent }}>{i + 1}</span>
            <span>
              <span className="block text-sm font-medium text-zinc-900">{step.label}</span>
              <span className="mt-1 block font-mono text-[11px] text-zinc-500">{step.sub}</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="font-mono text-xs leading-relaxed text-zinc-500">{project.tags.join('  ·  ')}</p>

      <div className="flex flex-wrap gap-3">
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-900 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-black">
            Live Demo ↗
          </a>
        )}
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-zinc-300 px-6 py-3 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white">
          Repository ↗
        </a>
      </div>
    </div>
  )
}

/**
 * Two equal halves. Left: the section heading. Right: the pictures, with the project's name over the
 * centre. Click any picture and it zooms to its full view, clear of dimming and names, while its
 * details slide open on the left, over the heading.
 * On desktop the section pins and the pictures form a vertical strip driven entirely by the scroll,
 * which slows down as each one reaches the centre. Kinds and names run past a ruler of lines there.
 * Only a click takes a picture to full size.
 * On mobile it is simply heading, then picture + details for each project.
 */
// picture sizes, relative to the full half
const SMALL = 0.2 // waiting in the strip
const CENTRE = 0.71 // centred
// how far each picture is zoomed inside its frame: opening the frame from CENTRE to full while going
// from ZOOM_CENTRE to ZOOM_OPEN uncovers the edges, and the picture itself grows only a little
const ZOOM_OPEN = 1.04
const ZOOM_CENTRE = 1.28
const ZOOM_SMALL = 1.45
const OPEN_MS = 900
const GAP = 0.045 // space between pictures, relative to the height
const EDGE = 0.1 // spare scroll before the first and after the last project, in steps

const SLOW = 0.8 // how much the strip slows at each picture: 0 = not at all, 1 = to a standstill
const SOFTEN_MS = 90 // evens out the steps of a mouse wheel

// The list over the picture: kinds | ruler | names (px)
const ROW = 32 // from one name to the next
const LINE = 10 // from one ruler line to the next
const LINES_PER_ROW = 3
const LINES = Array.from({ length: 11 }, (_, n) => n - 5)
// one place away from the centre a name is 12/18 of its size at 60%; one further and it is gone
const rowScale = (d: number) => 1 - Math.min(1, d) / 3
const rowFade = (d: number) => (d < 1 ? 1 - 0.4 * d : Math.max(0, 0.6 * (2 - d)))
// lines are longest at the centre: 36px, then 20, then 16
const lineWidth = (d: number) => (d < 1 ? 36 - 16 * d : Math.max(16, 20 - 4 * (d - 1)))
const lineFade = (d: number) => (d < 1 ? 1 - 0.6 * d : clamp01(0.4 - 0.7 * Math.max(0, d - 4)))

// The two boxes (desktop): 10px of black around and between them
const LEFT_BOX = 'lg:absolute lg:inset-y-2.5 lg:left-2.5 lg:right-[calc(50%+5px)]'
const RIGHT_BOX = 'lg:absolute lg:inset-y-2.5 lg:left-[calc(50%+5px)] lg:right-2.5'

// The strip continues past both ends with repeats, so there is always a picture above and below.
const STRIP = Array.from({ length: projects.length + 4 }, (_, n) => n - 2)
const wrapIndex = (i: number) => (i + projects.length) % projects.length

const ProjectSection = () => {
  const wrapRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const mediaRefs = useRef<Record<number, HTMLDivElement | null>>({}) // by place in the strip
  const zoomRefs = useRef<Record<number, HTMLSpanElement | null>>({})
  const dimRefs = useRef<(HTMLSpanElement | null)[]>([])
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([])
  const kindRefs = useRef<Record<number, HTMLSpanElement | null>>({})
  const nameRefs = useRef<Record<number, HTMLSpanElement | null>>({})
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const digitsRef = useRef<HTMLSpanElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const openRef = useRef<number | null>(null) // `open`, for the frame loop
  const atRef = useRef(0) // scroll position, in projects
  const pending = useRef<{ i: number; ms: number } | null>(null) // clicked, and on its way to full size
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const closeRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [desktop, setDesktop] = useState(false)
  const [active, setActive] = useState(0) // project on screen (desktop)
  const [open, setOpen] = useState<number | null>(null) // project whose details are showing

  const show = (i: number) => {
    setOpen(i)
    if (desktop) requestAnimationFrame(() => closeRefs.current[i]?.focus({ preventScroll: true }))
  }
  const hide = (i: number) => {
    setOpen(null)
    requestAnimationFrame(() => triggerRefs.current[i]?.focus({ preventScroll: true }))
  }

  useEffect(() => { openRef.current = open }, [open])

  // Click on a picture: bring it to the centre first if need be, then open it.
  const pick = (i: number) => {
    if (open === i) return hide(i)
    if (!desktop || Math.abs(atRef.current - i) < 0.25) return show(i)
    pending.current = { i, ms: 4000 } // given up after 4s
    goTo(i)
  }

  // Scroll to the spot where project i is fully in place.
  const goTo = (i: number) => {
    const wrap = wrapRef.current, sticky = stickyRef.current
    if (!wrap || !sticky) return
    const travel = wrap.offsetHeight - sticky.offsetHeight
    const top = wrap.getBoundingClientRect().top + window.scrollY + (travel * (i + EDGE)) / (LAST + 2 * EDGE)
    // SmoothScroll (Lenis) claims the event and animates; otherwise fall back to native smooth scrolling
    if (window.dispatchEvent(new CustomEvent('scroll-to', { detail: { top }, cancelable: true }))) {
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const wrap = wrapRef.current, sticky = stickyRef.current
    if (!wrap || !sticky) return
    const mq = window.matchMedia(DESKTOP)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let last = 0
    let current = 0
    let prevTravel = 0
    let opened = 0 // 0 to 1 as the clicked picture goes to full size
    let shown = 0 // project last opened
    let from: number | null = null // scroll position it was opened at
    let at: number | null = null // scroll position in steps, softened

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(200, now - last)
      last = now

      const H = mediaRefs.current[0]?.offsetHeight ?? 0 // height of the right box
      const range = LAST + 2 * EDGE
      const travel = wrap.offsetHeight - sticky.offsetHeight
      // keep an open project in place when the window is resized
      if (prevTravel && travel !== prevTravel && openRef.current !== null) {
        window.scrollTo(0, wrap.getBoundingClientRect().top + window.scrollY + (travel * (openRef.current + EDGE)) / range)
        at = null
        from = null
      }
      prevTravel = travel
      const raw = Math.min(LAST, Math.max(0, (-wrap.getBoundingClientRect().top / travel) * range - EDGE))
      at = at === null || reduce ? raw : at + (raw - at) * (1 - Math.exp(-dt / SOFTEN_MS))

      atRef.current = at

      const wanted = pending.current
      if (wanted && (wanted.ms -= dt) < 0) pending.current = null
      else if (wanted && Math.abs(at - wanted.i) < 0.08) {
        pending.current = null
        openRef.current = wanted.i
        from = wanted.i
        setOpen(wanted.i)
        requestAnimationFrame(() => closeRefs.current[wanted.i]?.focus({ preventScroll: true }))
      }
      if (openRef.current === null) from = null
      else {
        shown = openRef.current
        from ??= at
        if (Math.abs(at - from) > 0.1) {
          openRef.current = null
          setOpen(null) // scrolled away
        }
      }
      const goal = openRef.current === null ? 0 : 1
      opened = reduce ? goal : opened + Math.sign(goal - opened) * Math.min(Math.abs(goal - opened), dt / OPEN_MS)
      const full = smooth(opened) // 0 = CENTRE size, 1 = fills the box

      // `pos` is the place in the strip that is centred; an open picture is held dead centre
      const step = Math.min(LAST - 1, Math.floor(at))
      const t = at - step
      const glide = reduce ? Math.round(at) : step + t + (smooth(t) - t) * SLOW
      const pos = glide + (shown - glide) * full

      // sizes, then stack by height and slide so that `pos` is centred
      const near = STRIP.map((i) => Math.max(0, 1 - Math.abs(pos - i)))
      const centre = CENTRE + (1 - CENTRE) * full
      const sizes = near.map((n) => SMALL + (centre - SMALL) * n)
      const ys: number[] = []
      sizes.forEach((k, n) => ys.push(n === 0 ? 0 : ys[n - 1] + H * ((sizes[n - 1] + k) / 2 + GAP + 0.02 * full)))
      const base = Math.floor(pos) + 2
      const focus = ys[base] + (ys[base + 1] - ys[base]) * (pos - Math.floor(pos))

      STRIP.forEach((i, n) => {
        const media = mediaRefs.current[i]
        if (!media) return
        media.style.transform = `translate3d(0, ${(ys[n] - focus).toFixed(2)}px, 0) scale(${sizes[n].toFixed(4)})`
        const zoom = zoomRefs.current[i]
        const loose = ZOOM_SMALL + (ZOOM_CENTRE - ZOOM_SMALL) * near[n]
        if (zoom) zoom.style.transform = `scale(${(loose + (ZOOM_OPEN - loose) * full * near[n]).toFixed(4)})`
        const dim = dimRefs.current[i], chip = chipRefs.current[i]
        if (!dim || !chip) return
        dim.style.opacity = (0.4 * near[n] * (1 - full)).toFixed(3) // the names lie on it
        const on = String(near[n] > 0.85)
        if (chip.dataset.on !== on) chip.dataset.on = on
      })

      // the list fans out from its centre line as the section scrolls in
      const spread = reduce ? 1 : smooth(clamp01(1 - wrap.getBoundingClientRect().top / (sticky.offsetHeight * 0.6)))
      STRIP.forEach((i) => {
        const d = Math.abs(i - pos)
        for (const el of [kindRefs.current[i], nameRefs.current[i]]) {
          if (!el) continue
          el.style.transform = `translate3d(0, ${((i - pos) * ROW * spread).toFixed(2)}px, 0) scale(${rowScale(d).toFixed(4)})`
          el.style.opacity = (rowFade(d) * (d < 0.5 ? 1 : spread)).toFixed(3)
        }
      })
      if (listRef.current) listRef.current.style.opacity = (1 - full).toFixed(3)
      const shift = (pos * LINES_PER_ROW) % 1
      LINES.forEach((k, n) => {
        const el = lineRefs.current[n]
        if (!el) return
        const d = Math.abs(k - shift)
        el.style.transform = `translate3d(0, ${((k - shift) * LINE * spread).toFixed(2)}px, 0) scaleX(${((lineWidth(d) / 36) * spread).toFixed(4)})`
        el.style.opacity = lineFade(d).toFixed(3)
      })
      if (digitsRef.current) digitsRef.current.style.transform = `translate3d(0, ${((-100 * pos) / projects.length).toFixed(3)}%, 0)`

      const nearest = Math.round(pos)
      if (nearest !== current) {
        current = nearest
        setActive(nearest)
      }
    }

    // scrolling by hand calls off a zoom that is still under way
    const callOff = () => { pending.current = null }
    window.addEventListener('wheel', callOff, { passive: true })
    window.addEventListener('touchmove', callOff, { passive: true })

    const stop = () => cancelAnimationFrame(raf)
    let visible = false
    const sync = () => {
      stop()
      if (!visible || !mq.matches) return
      last = performance.now()
      at = null
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    io.observe(wrap)

    const onMode = () => {
      setDesktop(mq.matches)
      setOpen(null)
      sync()
      if (mq.matches) return
      ;[...Object.values(mediaRefs.current), ...Object.values(zoomRefs.current), ...dimRefs.current].forEach((el) => {
        if (el) el.style.transform = el.style.opacity = ''
      })
    }
    onMode()
    mq.addEventListener('change', onMode)
    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('wheel', callOff)
      window.removeEventListener('touchmove', callOff)
      mq.removeEventListener('change', onMode)
    }
  }, [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(open) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section
      ref={wrapRef}
      id="projects"
      className="projects-pin relative bg-black text-zinc-900"
      style={{ '--steps': LAST + 2 * EDGE } as React.CSSProperties}
    >
      <div ref={stickyRef} className="p-2.5 lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden lg:p-0">
        {/* Left half: section heading */}
        <div className={`rounded-[20px] bg-zinc-50 px-6 py-20 sm:px-12 md:px-16 lg:flex lg:flex-col lg:justify-center lg:px-[4.5rem] lg:py-0 xl:px-[5.5rem] ${LEFT_BOX}`}>
          <div data-motion="rise" className="mb-3 inline-flex items-center gap-2">
            <span className="h-px w-6 bg-zinc-400" />
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">Portfolio // Featured Engineering</span>
          </div>
          <h2 data-motion="title" className="font-cinzel-decorative text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-5xl">Selected Projects</h2>
          <p data-motion="rise" className="mt-6 max-w-md text-sm font-light leading-relaxed text-zinc-500 sm:text-base lg:text-sm">
            Real-world systems spanning AI retrieval pipelines, real-time WebRTC communications, and concurrent C++ network servers.
          </p>
        </div>

        {/* Jump between projects (desktop) */}
        <nav aria-label="Projects" inert={open !== null} className="absolute bottom-10 left-2.5 z-10 hidden gap-3 px-[3.75rem] lg:flex xl:px-[4.75rem]">
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${project.title}`}
              aria-current={active === i}
              className={`cursor-pointer rounded-full px-3 py-2 font-mono text-sm outline-none transition-colors duration-500 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/40 ${active === i ? 'text-zinc-900' : 'text-zinc-500'}`}
            >
              {pad2(i + 1)}
            </button>
          ))}
        </nav>

        {/* Right box: backdrop for the strip, then its black surround, which rounds off whatever passes
            under its edges (the shadow is exactly as wide as the gap) */}
        <div aria-hidden="true" className={`hidden rounded-[20px] bg-[#161616] lg:block ${RIGHT_BOX}`} />
        <div aria-hidden="true" className={`pointer-events-none z-[3] hidden rounded-[20px] shadow-[0_0_0_10px_#000] lg:block ${RIGHT_BOX}`} />

        {/* The list over the picture (desktop); the articles below carry the same text for screen readers */}
        <div ref={listRef} aria-hidden="true" className={`pointer-events-none z-[2] hidden overflow-hidden rounded-[20px] text-white lg:block ${RIGHT_BOX}`}>
          <span className="absolute left-8 top-1/2 h-4 -translate-y-1/2 overflow-hidden font-mono text-xs leading-4 text-white/60">
            <span ref={digitsRef} className="block">
              {projects.map((project) => <span key={project.id} className="block">{project.id}</span>)}
            </span>
          </span>
          <span className="absolute right-8 top-1/2 hidden -translate-y-1/2 font-mono text-xs leading-4 text-white/60 xl:block">{pad2(projects.length)}</span>
          {STRIP.map((i) => {
            const { kind, title, short } = projects[wrapIndex(i)]
            const text = 'absolute top-1/2 -mt-3 whitespace-nowrap text-lg font-semibold leading-6 tracking-tight opacity-0 will-change-transform'
            return (
              <React.Fragment key={i}>
                <span ref={(el) => { kindRefs.current[i] = el }} className={`${text} right-[calc(50%+50px)] origin-right`}>{kind}</span>
                <span ref={(el) => { nameRefs.current[i] = el }} className={`${text} left-[calc(50%+50px)] origin-left`}>{short ?? title}</span>
              </React.Fragment>
            )
          })}
          {LINES.map((k, n) => (
            <span key={k} ref={(el) => { lineRefs.current[n] = el }} className="absolute left-1/2 top-1/2 -ml-[18px] -mt-px h-[1.5px] w-9 bg-white opacity-0 will-change-transform" />
          ))}
        </div>

        {/* repeats that keep the strip going past either end */}
        {STRIP.filter((i) => i < 0 || i > LAST).map((i) => (
          <div
            key={i}
            ref={(el) => { mediaRefs.current[i] = el }}
            aria-hidden="true"
            onClick={() => pick(wrapIndex(i))}
            className={`hidden cursor-pointer overflow-hidden will-change-transform lg:block ${RIGHT_BOX}`}
            style={{ transform: 'scale(0)' }}
          >
            <span ref={(el) => { zoomRefs.current[i] = el }} className="absolute inset-0 will-change-transform">
              <Image src={projects[wrapIndex(i)].image.src} alt="" fill sizes="50vw" className="object-cover" />
            </span>
          </div>
        ))}

        {projects.map((project, i) => {
          const isOpen = open === i
          const offstage = desktop && active !== i
          return (
            <article key={project.id} aria-label={project.title} className="relative mt-2.5 overflow-hidden rounded-[20px] bg-zinc-50 lg:contents">
              {/* Picture */}
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:contents">
                <div
                  ref={(el) => { mediaRefs.current[i] = el }}
                  className={`absolute inset-0 overflow-hidden will-change-transform ${RIGHT_BOX}`}
                                 >
                  <button
                    ref={(el) => { triggerRefs.current[i] = el }}
                    type="button"
                    tabIndex={offstage ? -1 : undefined}
                    onClick={() => pick(i)}
                    aria-expanded={isOpen}
                    aria-controls={`project-${project.id}`}
                    aria-label={`${project.title}: ${isOpen ? 'hide' : 'show'} details`}
                    className="group absolute inset-0 h-full w-full cursor-pointer overflow-hidden outline-none"
                  >
                    <span ref={(el) => { zoomRefs.current[i] = el }} className={`absolute inset-0 will-change-transform max-lg:transition-[scale] max-lg:duration-[900ms] ${isOpen ? 'max-lg:scale-[1.06]' : ''}`}>
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </span>
                    <span ref={(el) => { dimRefs.current[i] = el }} aria-hidden="true" className={`absolute inset-0 bg-[#070707] max-lg:transition-opacity max-lg:duration-700 lg:opacity-0 ${isOpen ? 'opacity-0' : 'opacity-50'}`} />
                    <span aria-hidden="true" className="absolute inset-3 rounded-lg ring-white group-focus-visible:ring-2" />
                  </button>
                </div>

                {/* Name over the centre of the picture (mobile), and the details hint */}
                <h3 className="sr-only">{project.title}</h3>
                <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-[2] text-white ${RIGHT_BOX}`}>
                  <div className={`absolute inset-x-4 top-1/2 grid -translate-y-1/2 grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm font-semibold tracking-tight sm:text-lg lg:hidden transition-opacity duration-700 ${isOpen ? 'opacity-0' : ''}`}>
                    <span className="text-right">{project.kind}</span>
                    <span className="flex w-9 flex-col items-center gap-[8.5px]">
                      {LINES.slice(1, -1).map((k) => (
                        <span key={k} className="h-[1.5px] bg-white" style={{ width: lineWidth(Math.abs(k)), opacity: lineFade(Math.abs(k)) }} />
                      ))}
                    </span>
                    <span>{project.short ?? project.title}</span>
                  </div>
                  <span
                    ref={(el) => { chipRefs.current[i] = el }}
                    data-on={false}
                    className={`absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#070707] px-5 py-3 text-xs font-medium transition-[opacity,bottom] duration-500 lg:opacity-0 lg:data-[on=true]:opacity-100 ${isOpen ? 'lg:bottom-10' : 'lg:bottom-[18%]'}`}
                  >
                    {isOpen ? 'Hide details' : 'View details'}
                  </span>
                </div>
              </div>

              {/* Details: slide open over the heading (desktop) or unfold under the picture (mobile) */}
              <div
                id={`project-${project.id}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,clip-path] duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none lg:z-20 lg:block lg:bg-white ${LEFT_BOX} ${
                  isOpen ? 'grid-rows-[1fr] lg:[clip-path:inset(0_round_20px)]' : 'grid-rows-[0fr] lg:[clip-path:inset(100%_0_0_0_round_20px)]'
                }`}
              >
                <div data-lenis-prevent={desktop && isOpen ? '' : undefined} className="min-h-0 overflow-hidden px-6 [scrollbar-color:#d4d4d8_transparent] [scrollbar-width:thin] sm:px-12 lg:flex lg:h-full lg:overflow-y-auto lg:px-14 xl:px-20">
                  <div
                    className={`w-full max-w-xl pb-6 pt-8 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:m-auto lg:py-20 ${
                      isOpen ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-10 opacity-0'
                    }`}
                  >
                    <Details project={project} />
                  </div>
                </div>
                <button
                  ref={(el) => { closeRefs.current[i] = el }}
                  type="button"
                  onClick={() => hide(i)}
                  className="absolute right-6 top-6 hidden cursor-pointer rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-medium text-zinc-900 outline-none transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:ring-2 focus-visible:ring-zinc-900/40 lg:block"
                >
                  Close
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ProjectSection
