'use client'

import React, { useEffect, useRef } from 'react'

interface Step {
  label: string
  sub: string
}

interface Project {
  id: string
  title: string
  kind: string
  tagline: string
  description: string
  bullets: string[]
  tags: string[]
  highlight: string
  flow: Step[]
  accent: 'indigo' | 'emerald' | 'amber'
  demoUrl?: string
  githubUrl: string
  featured?: boolean
}

// Full class strings so Tailwind can see them
const ACCENTS = {
  indigo: { dot: 'bg-indigo-500', pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/70', glow: 'bg-indigo-500/30', node: 'border-indigo-400/60 text-indigo-200', pulse: 'via-indigo-300' },
  emerald: { dot: 'bg-emerald-500', pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70', glow: 'bg-emerald-500/30', node: 'border-emerald-400/60 text-emerald-200', pulse: 'via-emerald-300' },
  amber: { dot: 'bg-amber-500', pill: 'bg-amber-50 text-amber-700 border-amber-200/70', glow: 'bg-amber-500/30', node: 'border-amber-400/60 text-amber-200', pulse: 'via-amber-300' },
} as const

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
    accent: 'indigo',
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
    accent: 'emerald',
    demoUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '03',
    title: 'Multithreaded Proxy Web Server',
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
    accent: 'amber',
    githubUrl: 'https://github.com',
  },
]

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const pad2 = (n: number) => String(n).padStart(2, '0')

/** Dark architecture panel: the project's data flow, with a pulse travelling down each link. */
function FlowPanel({ project }: { project: Project }) {
  const a = ACCENTS[project.accent]
  return (
    <div className="relative overflow-hidden rounded-2xl bg-zinc-950 p-6 sm:p-7 xl:p-9 ring-1 ring-white/10">
      <div aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl ${a.glow}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div className="relative mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
        <span>Architecture</span>
        <span className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${a.dot} animate-pulse`} />
          live
        </span>
      </div>
      <ol className="relative">
        {project.flow.map((step, i) => (
          <li key={step.label} className={`relative flex items-start gap-4 ${i < project.flow.length - 1 ? 'pb-6 xl:pb-8' : ''}`}>
            {i < project.flow.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-1 left-[13px] top-8 w-px overflow-hidden bg-white/10">
                <span
                  className={`flow-pulse absolute left-0 h-1/2 w-px bg-gradient-to-b from-transparent ${a.pulse} to-transparent`}
                  style={{ animationDelay: `${i * 0.7}s` }}
                />
              </span>
            )}
            <span className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-zinc-900 font-mono text-[11px] ${a.node}`}>
              {i + 1}
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-medium text-zinc-100 xl:text-base">{step.label}</span>
              <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">{step.sub}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

const ProjectSection = () => {
  const wrapRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([])
  const fillRef = useRef<HTMLSpanElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)

  // Clicking a milestone scrolls to the spot where that project's card is fully in place.
  const goTo = (i: number) => {
    const wrap = wrapRef.current, sticky = stickyRef.current
    if (!wrap || !sticky) return
    const step = (wrap.offsetHeight - sticky.offsetHeight) / (projects.length - 1)
    const top = wrap.getBoundingClientRect().top + window.scrollY + i * step + 1
    // SmoothScroll (Lenis) claims the event and animates; otherwise fall back to native smooth scrolling
    if (window.dispatchEvent(new CustomEvent('scroll-to', { detail: { top }, cancelable: true }))) {
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  // Desktop: the section pins. Each next card rises from below and settles over the previous one,
  // which recedes into a deck (slightly smaller, higher and dimmer). The timeline tracks progress.
  useEffect(() => {
    const wrap = wrapRef.current, sticky = stickyRef.current
    const mq = window.matchMedia('(min-width: 1024px)')
    if (!wrap || !sticky) return
    let pinned = false

    const update = () => {
      if (!mq.matches) {
        if (pinned) {
          cardRefs.current.forEach((c) => { if (c) { c.style.transform = ''; c.style.removeProperty('--d') } })
          pinned = false
        }
        return
      }
      pinned = true
      const total = wrap.offsetHeight - sticky.offsetHeight
      const prog = clamp01(-wrap.getBoundingClientRect().top / total) * (projects.length - 1)
      cardRefs.current.forEach((c, i) => {
        if (!c) return
        const t = i === 0 ? 1 : smooth(clamp01(prog - (i - 1))) // arrival
        const d = Math.max(0, Math.min(prog - i, 2)) // how far this card has receded
        const sc = 1 - 0.045 * d
        c.style.transform = `translate3d(0, calc(${((1 - t) * 118).toFixed(2)}% - ${(d * 18).toFixed(1)}px), 0) scale(${sc.toFixed(4)})`
        c.style.setProperty('--d', d.toFixed(3))
      })
      nodeRefs.current.forEach((n, i) => n && (n.dataset.on = String(prog >= i - 0.4)))
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${(prog / (projects.length - 1)).toFixed(4)})`
      if (counterRef.current) counterRef.current.textContent = pad2(Math.min(projects.length, Math.round(prog) + 1))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('lenis-frame', update) // same-frame update while Lenis is smoothing
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('lenis-frame', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section
      ref={wrapRef}
      id="projects"
      className="projects-pin relative bg-zinc-50 text-zinc-900 border-t border-zinc-200/70"
      style={{ '--steps': projects.length - 1 } as React.CSSProperties}
    >
      <div ref={stickyRef} className="py-24 sm:py-32 lg:py-0 lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden">
        <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-12 md:px-16 lg:flex lg:h-full lg:flex-col lg:px-20 lg:pb-12 lg:pt-16 xl:px-24">

          {/* Section header */}
          <div className="mb-14 flex shrink-0 flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-8">
            <div>
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="h-px w-6 bg-zinc-400" />
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">Portfolio // Featured Engineering</span>
              </div>
              <h2 className="font-cinzel-decorative text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-5xl">Selected Projects</h2>
            </div>
            <p className="max-w-md text-sm font-light leading-relaxed text-zinc-500 sm:text-base lg:text-sm">
              Real-world systems spanning AI retrieval pipelines, real-time WebRTC communications, and concurrent C++ network servers.
            </p>
          </div>

          <div className="lg:flex lg:min-h-0 lg:flex-1 lg:gap-12 xl:gap-16">

            {/* Timeline (desktop): short, centred beside the cards */}
            <div className="hidden w-44 shrink-0 flex-col justify-center lg:flex">
              <div className="mb-6 font-mono text-xs text-zinc-400">
                <span ref={counterRef} className="text-base font-semibold text-zinc-900">01</span> / {pad2(projects.length)}
              </div>
              <ol className="relative flex h-60 flex-col justify-between" aria-label="Project timeline">
                <span aria-hidden="true" className="absolute bottom-[10px] left-[9px] top-[10px] w-px bg-zinc-200" />
                <span ref={fillRef} aria-hidden="true" className="absolute bottom-[10px] left-[9px] top-[10px] w-px origin-top bg-zinc-900" style={{ transform: 'scaleY(0)' }} />
                {projects.map((project, i) => (
                  <li key={project.id} ref={(el) => { nodeRefs.current[i] = el }} data-on={i === 0} className="group/node relative">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to project ${project.id}: ${project.title}`}
                      className="flex w-full cursor-pointer items-center gap-4 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                    >
                      <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-zinc-50 transition-all duration-500 group-hover/node:border-zinc-500 group-data-[on=true]/node:border-zinc-900 group-data-[on=true]/node:bg-zinc-900 group-data-[on=true]/node:shadow-[0_0_0_5px_rgba(24,24,27,0.08)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 transition-colors duration-500 group-data-[on=true]/node:bg-white" />
                      </span>
                      <span className="flex flex-col leading-tight">
                        <span className="text-sm font-semibold text-zinc-400 transition-colors duration-500 group-hover/node:text-zinc-700 group-data-[on=true]/node:text-zinc-900">{project.title.split(' ').slice(0, 2).join(' ')}</span>
                        <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400/80">{project.kind}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Cards: a plain list on mobile, a pinned deck on desktop */}
            <div className="space-y-8 lg:relative lg:min-w-0 lg:flex-1 lg:space-y-0">
              <div className="space-y-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-5 lg:space-y-0">
                {projects.map((project, i) => {
                  const a = ACCENTS[project.accent]
                  return (
                    <article
                      key={project.id}
                      ref={(el) => { cardRefs.current[i] = el }}
                      className="relative origin-top overflow-hidden rounded-[28px] border border-zinc-200/80 bg-white p-7 shadow-[0_30px_70px_-35px_rgba(24,24,27,0.35)] will-change-transform sm:p-10 lg:absolute lg:inset-0 lg:flex lg:items-center lg:p-10 xl:p-12"
                    >
                      {/* receded cards dim a little */}
                      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-zinc-900 opacity-0 lg:[opacity:calc(var(--d,0)*0.07)]" />

                      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Details */}
                        <div className="space-y-5 lg:col-span-7">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-zinc-400">{'//'} {project.id}</span>
                            {project.featured && (
                              <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">Featured</span>
                            )}
                            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${a.pill}`}>{project.highlight}</span>
                          </div>

                          <div>
                            <h3 className="font-cinzel-decorative text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl xl:text-5xl">{project.title}</h3>
                            <p className="mt-2 font-mono text-sm text-zinc-500 xl:text-base">{project.tagline}</p>
                          </div>

                          <p className="text-[15px] font-light leading-relaxed text-zinc-600 xl:text-lg">{project.description}</p>

                          <ul className="space-y-3 text-sm font-light leading-relaxed text-zinc-600 xl:text-base">
                            {project.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3">
                                <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.tags.map((tag) => (
                              <span key={tag} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-zinc-600">{tag}</span>
                            ))}
                          </div>
                        </div>

                        {/* Architecture + links */}
                        <div className="space-y-5 lg:col-span-5">
                          <FlowPanel project={project} />
                          <div className="flex items-center gap-3">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-black"
                              >
                                <span>Live Demo</span>
                                <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
                                </svg>
                              </a>
                            )}
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white ${!project.demoUrl ? 'flex-1' : ''}`}
                            >
                              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                              </svg>
                              <span>Repository</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
