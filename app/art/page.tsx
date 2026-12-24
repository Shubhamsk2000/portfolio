import React from 'react'
import Link from 'next/link'

export default function ArtPage() {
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
            Creative Expression
          </span>
          <h1 data-motion="title" className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative mt-3">
            Art & Sketches
          </h1>
          <p data-motion="rise" className="mt-4 text-lg text-zinc-600 font-light leading-relaxed">
            A visual gallery of drawings, character designs, and digital illustrations. Coming soon with high-res artwork!
          </p>
        </div>

        {/* Placeholder / Gallery Grid */}
        <div data-motion="group" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="group aspect-4/5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex flex-col items-center justify-center p-8 text-center hover:border-zinc-400 transition-all shadow-xs"
            >
              <div className="text-4xl mb-3 text-zinc-300 group-hover:scale-110 transition-transform">
                🎨
              </div>
              <p className="text-sm font-medium text-zinc-600">Artwork #{item}</p>
              <p className="text-xs text-zinc-400 mt-1">Curating pieces...</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
