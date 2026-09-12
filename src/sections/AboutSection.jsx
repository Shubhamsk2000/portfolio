import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Trophy, Award, BookOpen, Code2, ExternalLink } from 'lucide-react';

const AboutSection = ({ id }) => {
  return (
    <section
      id={id}
      className="relative min-h-screen w-full bg-zinc-950 py-24 md:py-32 px-6 md:px-16 flex flex-col items-center overflow-hidden"
      aria-label="About"
    >
      {/* Large decorative background letter */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] md:text-[20vw] font-black text-white/[0.015] pointer-events-none select-none leading-none z-0"
        aria-hidden="true"
      >
        SK
      </div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl mb-16 md:mb-20 z-10"
      >
        <div className="flex items-center space-x-4 mb-3">
          <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
          <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Background &amp; Interests</span>
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
          ABOUT ME
        </h2>
      </motion.div>

      <div className="w-full max-w-7xl z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

        {/* Left — Bio */}
        <div className="flex flex-col space-y-12">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-5 h-[2px] bg-white" aria-hidden="true"></span>
              <span className="text-white font-semibold tracking-widest text-sm uppercase">Who I Am</span>
            </div>
            <p className="text-zinc-300 text-lg md:text-xl font-light leading-relaxed mb-6">
              I'm a Fullstack Developer with a deep passion for backend engineering, distributed systems, and crafting intuitive user interfaces. I love turning complex problems into elegant, performant solutions.
            </p>
            <p className="text-zinc-500 text-base font-light leading-relaxed">
              Currently pursuing a B.E. in Electronics &amp; Telecommunication, I've built systems ranging from real-time P2P apps to AI-powered plagiarism detection pipelines. I'm always looking for the next hard problem to solve.
            </p>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-5 h-[2px] bg-zinc-600" aria-hidden="true"></span>
              <span className="text-zinc-400 font-semibold tracking-widest text-sm uppercase">Interests</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Code2, label: "Systems Programming", sub: "C++ & Linux" },
                { icon: BookOpen, label: "Reading", sub: "Non-fiction & Tech" },
                { icon: Trophy, label: "Competitive Coding", sub: "LeetCode · Rating 1550+" },
                { icon: GraduationCap, label: "Open Source", sub: "Contributing & Learning" }
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="p-4 border border-zinc-800/60 rounded-xl bg-zinc-900/30 hover:border-zinc-600/60 hover:bg-zinc-900/60 transition-all duration-300 group"
                >
                  <Icon size={18} className="text-zinc-500 mb-3 group-hover:text-zinc-300 transition-colors" aria-hidden="true" />
                  <div className="text-zinc-300 text-sm font-medium mb-0.5">{label}</div>
                  <div className="text-zinc-600 text-xs font-mono">{sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — Education & Achievements */}
        <div className="flex flex-col space-y-12 lg:pl-8 lg:border-l border-zinc-800/40">

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap size={18} className="text-zinc-500" aria-hidden="true" />
              <span className="text-white font-semibold tracking-widest text-sm uppercase">Education</span>
            </div>
            <div className="p-6 border border-zinc-800/60 rounded-xl bg-zinc-900/20 hover:border-zinc-700/60 transition-colors duration-300">
              <h4 className="text-lg font-bold text-white mb-1 leading-snug">
                SCTR's Pune Institute of Computer Technology
              </h4>
              <p className="text-zinc-400 text-sm mb-3">
                B.E. in Electronics &amp; Telecommunication
              </p>
              <span className="inline-block text-zinc-600 text-[10px] font-mono tracking-[0.2em] uppercase bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">
                June 2022 – April 2026
              </span>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Trophy size={18} className="text-zinc-500" aria-hidden="true" />
              <span className="text-white font-semibold tracking-widest text-sm uppercase">Achievements</span>
            </div>
            <ul className="space-y-5">
              <li className="group">
                <a
                  href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=A2DA23AB5CE22FDB6FF27F989F4F82DCDFECAEBF2D6E875B37CFC4B2451539FC"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4 p-4 border border-zinc-800/60 rounded-xl bg-zinc-900/20 hover:border-zinc-600/60 hover:bg-zinc-900/50 transition-all duration-300"
                  aria-label="Oracle Cloud Infrastructure certification credential"
                >
                  <Award size={16} className="text-zinc-500 mt-0.5 shrink-0 group-hover:text-zinc-300 transition-colors" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <div className="text-zinc-200 text-sm font-medium group-hover:text-white transition-colors">
                      Oracle Cloud Infrastructure Foundations Associate
                    </div>
                    <div className="text-zinc-600 text-xs font-mono mt-0.5">2025 · Verified Credential</div>
                  </div>
                  <ExternalLink size={12} className="text-zinc-700 shrink-0 mt-1 group-hover:text-zinc-400 transition-colors" aria-hidden="true" />
                </a>
              </li>
              <li className="group">
                <a
                  href="https://leetcode.com/u/Shubhamsk2000/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4 p-4 border border-zinc-800/60 rounded-xl bg-zinc-900/20 hover:border-zinc-600/60 hover:bg-zinc-900/50 transition-all duration-300"
                  aria-label="LeetCode profile"
                >
                  <Award size={16} className="text-zinc-500 mt-0.5 shrink-0 group-hover:text-zinc-300 transition-colors" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <div className="text-zinc-200 text-sm font-medium group-hover:text-white transition-colors">
                      LeetCode Rating 1550+
                    </div>
                    <div className="text-zinc-600 text-xs font-mono mt-0.5">350+ problems solved · @Shubhamsk2000</div>
                  </div>
                  <ExternalLink size={12} className="text-zinc-700 shrink-0 mt-1 group-hover:text-zinc-400 transition-colors" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
