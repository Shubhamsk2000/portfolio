'use client'

import React, { useState } from 'react'

const ContactSection = () => {
  const [copied, setCopied] = useState(false)
  const email = 'skondhalkar316@gmail.com'
  const phone = '+91 9527883053'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = form.elements as unknown as Record<string, HTMLInputElement>
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.value,
          email: f.email.value,
          subject: f.subject.value,
          message: f.message.value,
          website: f.website.value,
        }),
      })
      const data = await res.json()
      if (!data.ok) throw new Error(data.error)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white text-zinc-900 border-t border-zinc-200/70">
      <div className="w-full px-6 sm:px-12 md:px-20 lg:px-24 max-w-[96rem] mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div data-motion="rise" className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-zinc-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Connect // Inquiries
              </span>
            </div>
            <h2 data-motion="title" className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative">
              Let&apos;s Build Together
            </h2>
          </div>
          <p data-motion="rise" className="text-sm sm:text-base text-zinc-500 max-w-md font-light leading-relaxed">
            Whether you have a software engineering opportunity, a distributed systems challenge, or want to connect—my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Details & Socials (5-cols) */}
          <div data-motion="group" className="lg:col-span-5 space-y-8">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-medium text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open to Software Engineering roles & collaborations</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold font-cinzel-decorative text-zinc-900">
                Direct Channels
              </h3>
              <p className="text-sm text-zinc-500 font-light leading-relaxed">
                Based in Pune, India. Available for on-site or remote engineering roles.
              </p>
            </div>

            {/* Email Box with 1-click copy */}
            <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-between gap-4">
              <div className="space-y-0.5 overflow-hidden">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Email</span>
                <a
                  href={`mailto:${email}`}
                  className="text-sm sm:text-base font-mono font-medium text-zinc-800 hover:text-zinc-900 truncate block hover:underline"
                >
                  {email}
                </a>
              </div>
              <button
                onClick={handleCopyEmail}
                type="button"
                className="shrink-0 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-mono font-medium text-zinc-700 hover:bg-zinc-900 hover:text-white transition-all shadow-xs cursor-pointer"
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>

            {/* Phone badge */}
            <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Phone</span>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="text-sm sm:text-base font-mono font-medium text-zinc-800 hover:text-zinc-900 block hover:underline"
                >
                  {phone}
                </a>
              </div>
              <span className="font-mono text-xs text-zinc-400">Available</span>
            </div>

            {/* Social Links */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                Professional Networks
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs font-mono text-zinc-700 hover:bg-zinc-900 hover:text-white transition-all cursor-pointer"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs font-mono text-zinc-700 hover:bg-zinc-900 hover:text-white transition-all cursor-pointer"
                >
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Form (7-cols) */}
          <div data-motion="rise" className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-zinc-50/80 border border-zinc-200/80 shadow-xs space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-zinc-600 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-zinc-600 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-zinc-600 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  placeholder="Software Engineering Role / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-zinc-600 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Share details about the role, team, or project..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all resize-none"
                />
              </div>

              {/* honeypot: hidden from people, bots fill it in */}
              <input id="website" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="disabled:opacity-60 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 text-white font-medium text-sm hover:bg-black transition-all shadow-md cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>{status === 'sending' ? 'Sending…' : 'Send Message'}</span>
                <span>&rarr;</span>
              </button>
              <p role="status" className={`text-center text-sm ${status === 'error' ? 'text-red-600' : 'text-emerald-700'}`}>
                {status === 'sent' && 'Thanks! Your message is on its way. I will reply soon.'}
                {status === 'error' && `Could not send. Please email ${email} directly.`}
              </p>
            </form>
          </div>

        </div>

        {/* Minimalist Footer */}
        <div className="mt-28 pt-12 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <p>© {new Date().getFullYear()} Shubham Kondhalkar • Pune, India</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Top &uarr;</a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ContactSection