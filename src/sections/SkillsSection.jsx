import React from 'react';
import { motion } from 'motion/react';

const skillCategories = [
  {
    name: "Languages",
    id: "01",
    skills: ["JavaScript", "C++", "Python", "SQL", "HTML / CSS"]
  },
  {
    name: "Frontend",
    id: "02",
    skills: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"]
  },
  {
    name: "Backend",
    id: "03",
    skills: ["Node.js", "Express.js", "WebRTC", "Socket.io", "REST APIs", "LangChain"]
  },
  {
    name: "Databases",
    id: "04",
    skills: ["MongoDB", "MySQL", "Redis", "SQLite FTS5"]
  },
  {
    name: "Tools & Infra",
    id: "05",
    skills: ["Linux", "Git", "AWS Lambda", "AWS S3", "BullMQ", "Docker"]
  }
];

const SkillsSection = ({ id }) => {
  return (
    <section
      id={id}
      className="relative min-h-screen w-full bg-zinc-950 py-24 md:py-32 px-6 md:px-16 flex flex-col items-center overflow-hidden"
      aria-label="Skills"
    >

      {/* Background decorative grid */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[25%] left-0 right-0 h-px bg-zinc-800/15" />
        <div className="absolute bottom-[25%] left-0 right-0 h-px bg-zinc-800/15" />
        <div className="absolute top-0 bottom-0 left-[25%] w-px bg-zinc-800/15" />
        <div className="absolute top-0 bottom-0 right-[25%] w-px bg-zinc-800/15" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl mb-16 md:mb-24 z-10"
      >
        <div className="flex items-center space-x-4 mb-3">
          <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
          <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Tools &amp; Technologies</span>
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
          SKILLS
        </h2>
      </motion.div>

      <div className="w-full max-w-7xl z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {skillCategories.map((cat, catIdx) => {
          // Last item in a 3-col grid — center it if it's the only one on the last row
          const isLastOdd = catIdx === skillCategories.length - 1 && skillCategories.length % 3 !== 0;
          return (
            <motion.div
              key={cat.name}
              className={`relative p-7 border border-zinc-800/60 bg-zinc-950/60 group hover:border-zinc-600/60 hover:bg-zinc-900/30 transition-all duration-500 backdrop-blur-sm rounded-xl ${
                isLastOdd ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-zinc-700/0 group-hover:border-zinc-500/60 transition-all duration-400 rounded-tl-xl" aria-hidden="true" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-zinc-700/0 group-hover:border-zinc-500/60 transition-all duration-400 rounded-br-xl" aria-hidden="true" />

              <div className="flex items-center justify-between mb-7">
                <span className="text-zinc-300 text-xs font-mono tracking-[0.25em] uppercase font-semibold">{cat.name}</span>
                <span className="text-zinc-700 font-mono text-[10px] tabular-nums">{cat.id}</span>
              </div>

              <div className="flex flex-wrap gap-2.5" role="list" aria-label={`${cat.name} skills`}>
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    role="listitem"
                    className="px-3.5 py-1.5 bg-zinc-900/80 border border-zinc-800/80 text-zinc-300 text-sm hover:text-white hover:border-zinc-600 hover:bg-zinc-800 transition-all duration-200 cursor-default rounded-lg"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
