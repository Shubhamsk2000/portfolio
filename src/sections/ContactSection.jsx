import React from 'react';
import { motion } from 'motion/react';
import { FileText } from 'lucide-react';

const ContactSection = ({ id }) => {
  return (
    <section
      id={id}
      className="relative min-h-screen w-full flex flex-col justify-center px-6 md:px-16 lg:px-32 bg-zinc-950 overflow-hidden py-24 md:py-32"
      aria-label="Contact"
    >

      {/* Background geometric lines */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[20%] left-0 right-0 h-px bg-zinc-800/15" />
        <div className="absolute bottom-[20%] left-0 right-0 h-px bg-zinc-800/15" />
        <div className="absolute top-0 bottom-0 right-[30%] w-px bg-zinc-800/10" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">

        <motion.div
          className="flex items-center space-x-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
          <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Let's Connect</span>
        </motion.div>

        <motion.h2
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black text-white leading-none tracking-tighter mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          GET IN<br className="sm:hidden" /> TOUCH
        </motion.h2>

        {/* Open to work badge */}
        <motion.div
          className="flex items-center gap-3 mb-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-mono px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
            Open to opportunities
          </span>
        </motion.div>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-12"
        >
          <p className="text-zinc-600 text-xs font-mono tracking-widest uppercase mb-3">Email</p>
          <a
            href="mailto:skondhalkar316@gmail.com"
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-white hover:text-zinc-300 transition-colors border-b border-zinc-700 hover:border-zinc-400 pb-1.5 inline-block break-words max-w-full"
            aria-label="Send email to skondhalkar316@gmail.com"
          >
            skondhalkar316@gmail.com
          </a>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center gap-4 mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <a
            href="mailto:skondhalkar316@gmail.com"
            className="flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-zinc-200 active:scale-95 hover:scale-105 transition-all w-full sm:w-fit shadow-xl"
            aria-label="Send an email"
          >
            <i className="fas fa-envelope" aria-hidden="true"></i>
            <span>Send Email</span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 bg-transparent border border-zinc-700 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 hover:border-zinc-500 active:scale-95 hover:scale-105 transition-all w-full sm:w-fit"
            aria-label="Download resume PDF"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="pt-12 border-t border-zinc-800/50"
        >
          <div className="flex items-center space-x-3 mb-8">
            <span className="w-6 h-px bg-zinc-700" aria-hidden="true"></span>
            <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Find me on</span>
          </div>
          <div className="flex flex-wrap gap-4" role="list" aria-label="Social links">
            {[
              {
                href: "https://github.com/Shubhamsk2000",
                icon: "fab fa-github",
                label: "GitHub",
                ariaLabel: "GitHub profile"
              },
              {
                href: "https://www.linkedin.com/in/shubham-kondhalkar/",
                icon: "fab fa-linkedin",
                label: "LinkedIn",
                ariaLabel: "LinkedIn profile"
              },
              {
                href: "https://leetcode.com/u/Shubhamsk2000/",
                icon: "fas fa-code",
                label: "LeetCode",
                ariaLabel: "LeetCode profile"
              }
            ].map(({ href, icon, label, ariaLabel }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={ariaLabel}
                role="listitem"
                className="flex items-center gap-3 px-5 py-3 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-900/50 active:scale-95 transition-all duration-300 group"
              >
                <i className={`${icon} text-base group-hover:-translate-y-0.5 transition-transform`} aria-hidden="true"></i>
                <span className="text-sm font-medium">{label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer strip */}
      <div className="absolute bottom-6 left-6 right-6 md:left-16 md:right-16 flex flex-col sm:flex-row items-start sm:items-center justify-between text-zinc-700 text-[10px] font-mono tracking-[0.15em] uppercase gap-2">
        <span>© {new Date().getFullYear()} Shubham Kondhalkar</span>
        <div className="flex items-center gap-3">
          <span className="w-4 h-px bg-zinc-800 hidden sm:block" aria-hidden="true"></span>
          <span>Pune, India</span>
          <span className="w-4 h-px bg-zinc-800" aria-hidden="true"></span>
          <span>Portfolio v2</span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
