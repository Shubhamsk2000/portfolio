import React from 'react'

interface SkillCategory {
  id: string
  title: string
  category: string
  icon: React.ReactNode
  description: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Core Languages',
    category: 'Foundations & Logic',
    icon: (
      <svg className="w-5 h-5 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    description: 'Strong foundation in systems programming, object-oriented concepts, and web languages.',
    skills: ['JavaScript (ES6+)', 'C++', 'SQL', 'Data Structures', 'OOP Concepts'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    category: 'Client & UI Animations',
    icon: (
      <svg className="w-5 h-5 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    description: 'Engineering responsive, smooth web interfaces with contemporary rendering and animation engines.',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'GSAP', 'HTML5', 'CSS3 / Modern CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    category: 'APIs, Caching & Databases',
    icon: (
      <svg className="w-5 h-5 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    description: 'Scalable server architecture, robust RESTful APIs, asynchronous queuing, and vector search.',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Redis', 'BullMQ', 'RESTful APIs', 'Authentication (JWT)'],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Infrastructure',
    category: 'DevOps & Tooling',
    icon: (
      <svg className="w-5 h-5 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    description: 'Deploying serverless cloud architectures, automation, and command-line developer tooling.',
    skills: ['AWS (Lambda, S3)', 'Git & GitHub', 'Linux', 'Postman', 'Cloud Fundamentals', 'CI/CD'],
  },
]

const SkillSection = () => {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-zinc-50/60 text-zinc-900 border-t border-zinc-200/70">
      <div className="w-full px-6 sm:px-12 md:px-20 lg:px-24 max-w-[96rem] mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-zinc-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Capabilities // Technical Arsenal
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative">
              Skills & Expertise
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-500 max-w-md font-light leading-relaxed">
            Full-stack capabilities spanning modern JavaScript/TypeScript, systems-level C++, scalable cloud backends, and data pipelines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="group p-8 sm:p-9 rounded-3xl bg-white border border-zinc-200/80 shadow-xs hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-zinc-100/80 border border-zinc-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    {cat.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 font-cinzel-decorative mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-zinc-500 font-light leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200/70 text-xs font-mono text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Problem Solving & Cloud Credential Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-zinc-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-600">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-zinc-900">Competitive Mastery:</span>
            <span>LeetCode 350+ Solved (Rating 1568) • OCI Cloud Certified</span>
          </div>
          <span className="text-zinc-400 font-light">Committed to engineering depth & continuous rigor.</span>
        </div>

      </div>
    </section>
  )
}

export default SkillSection