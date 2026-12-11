'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

const ArrowBadge = ({ dark = false }: { dark?: boolean }) => (
  <span
    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-45 ${
      dark
        ? 'border-white/25 text-white group-hover:border-white group-hover:bg-white group-hover:text-zinc-950'
        : 'border-zinc-900/20 text-zinc-900 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white'
    }`}
  >
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M5 12h14m0 0l-6-6m6 6l-6 6" />
    </svg>
  </span>
)

export default function BeyondCode() {
  const rootRef = useRef<HTMLElement>(null)

  // reveal the cards one after another the first time the section scrolls into view
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        root.dataset.in = 'true'
        io.disconnect()
      },
      { threshold: 0.15 },
    )
    io.observe(root)
    return () => io.disconnect()
  }, [])

  const reveal = 'translate-y-8 opacity-0 transition-all duration-[900ms] ease-out group-data-[in=true]/sec:translate-y-0 group-data-[in=true]/sec:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100'

  return (
    <section ref={rootRef} id="beyond" data-in="false" className="group/sec border-t border-zinc-200/80 bg-white py-20 text-zinc-900 sm:py-24">
      <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-12 md:px-20 lg:px-24">
        {/* Header */}
        <div className={`mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end ${reveal}`}>
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="h-px w-6 bg-zinc-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">Off the clock</span>
            </div>
            <h2 className="font-cinzel-decorative text-2xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Beyond The Code</h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-zinc-500 sm:text-base">
            Engineering is how I build. Books, films and drawing are how I think about everything else.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Books: the tall feature card, with the real covers */}
          <Link
            href="/books"
            className={`group group/books relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-3xl bg-[#f1ebdf] p-7 sm:p-8 lg:col-span-7 lg:row-span-2 lg:min-h-[28rem] ${reveal}`}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="font-mono text-xs text-zinc-500">01 {'//'} Library</span>
                <h3 className="font-cinzel-decorative mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">Books I Like</h3>
                <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-600">
                  Epics, history and adventure: the stories that shaped how I think.
                </p>
              </div>
              <ArrowBadge />
            </div>

            <div className="relative mx-auto mt-8 w-[78%]">
              <Image
                src="/books/shelf.webp"
                alt="A row of illustrated books"
                width={2345}
                height={956}
                sizes="(min-width:1024px) 50vw, 100vw"
                className="h-auto w-full origin-bottom transition-transform duration-700 ease-out group-hover/books:-translate-y-2 group-hover/books:scale-[1.02]"
              />
            </div>
          </Link>

          {/* Cinema */}
          <Link
            href="/movies"
            className={`group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-3xl bg-zinc-950 p-7 text-white sm:p-8 lg:col-span-5 [transition-delay:120ms] ${reveal}`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative flex items-start justify-between gap-6">
              <div>
                <span className="font-mono text-xs text-zinc-500">02 {'//'} Cinema</span>
                <h3 className="font-cinzel-decorative mt-3 text-xl font-bold tracking-tight sm:text-2xl">Movies &amp; Cinema</h3>
              </div>
              <ArrowBadge dark />
            </div>
            <div className="relative">
              <p className="max-w-xs text-sm font-light leading-relaxed text-zinc-400">
                Films and anime with a world you can step into, and stories that stay long after the credits.
              </p>
              <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500">
                {['Studio Ghibli', 'Denis Villeneuve', 'Christopher Nolan', 'Makoto Shinkai'].map((n) => (
                  <span key={n} className="whitespace-nowrap">{n}</span>
                ))}
              </p>
            </div>
          </Link>

          {/* Art */}
          <Link
            href="/art"
            className={`group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 sm:p-8 lg:col-span-5 [transition-delay:240ms] ${reveal}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(circle,#d4d4d8_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
            />
            <div className="relative flex items-start justify-between gap-6">
              <div>
                <span className="font-mono text-xs text-zinc-400">03 {'//'} Studio</span>
                <h3 className="font-cinzel-decorative mt-3 text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">Art &amp; Sketches</h3>
              </div>
              <ArrowBadge />
            </div>
            <div className="relative flex items-end justify-between gap-6">
              <p className="max-w-xs text-sm font-light leading-relaxed text-zinc-500">
                Drawings, character studies and digital illustration, collected in one place.
              </p>
              <span className="shrink-0 rounded-full border border-zinc-200 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">Gallery in progress</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
