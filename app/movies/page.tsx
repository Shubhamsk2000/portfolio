import React from 'react'
import Link from 'next/link'

export default function MoviesPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900 py-16 px-6 sm:px-12 md:px-20 lg:px-24">
      <div className="max-w-5xl mx-auto">
        {/* Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors mb-12"
        >
          <span>&larr;</span> Back to Home
        </Link>

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Cinema & Storytelling
          </span>
          <h1 data-motion="title" className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative mt-3">
            Movies & Cinema
          </h1>
          <p data-motion="rise" className="mt-4 text-lg text-zinc-600 font-light leading-relaxed">
            A curation of films, anime masterpieces, and cinematic narratives that left a lasting impression.
          </p>
        </div>

        {/* Placeholder / Cinema Grid */}
        <div data-motion="group" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex flex-col justify-between hover:border-zinc-400 transition-all shadow-xs"
            >
              <div>
                <div className="text-3xl mb-4">🎬</div>
                <h2 className="text-lg font-bold text-zinc-800">Film / Anime #{item}</h2>
                <p className="text-sm text-zinc-500 mt-2">Director, genre & personal review coming soon.</p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/60 text-xs font-medium text-zinc-400">
                Must Watch
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
