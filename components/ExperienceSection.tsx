import React from 'react'

interface Experience {
  id: string
  period: string
  role: string
  company: string
  location: string
  type: string
  description: string[]
  technologies: string[]
}

const experiences: Experience[] = [
  {
    id: 'exp-1',
    period: 'Aug 2024 — Jan 2025',
    role: 'Software Developer Intern',
    company: 'Virtuebyte',
    location: 'Pune, India',
    type: 'Internship',
    description: [
      'Achieved +30% faster page load time by optimizing React components and integrating efficient backend APIs.',
      'Built a secure authentication system with JWT, password hashing, and email notifications using Node.js, Express.js, and Nodemailer.',
      'Deployed serverless architecture on AWS (Lambda + S3), improving scalability while significantly reducing infrastructure overhead.',
      'Collaborated within an Agile engineering team, actively participating in peer code reviews and upholding code quality standards.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'AWS Lambda', 'AWS S3', 'JWT', 'Nodemailer', 'Agile'],
  },
]

const education = [
  {
    id: 'edu-1',
    period: 'June 2022 — April 2026',
    degree: 'Bachelor of Engineering in Electronics & Telecommunication',
    institution: "SCTR's Pune Institute of Computer Technology (PICT)",
    details: 'Rigorous coursework in Data Structures, Object-Oriented Programming, Computer Networks, and Cloud Fundamentals.',
  },
]

const achievements = [
  {
    id: 'ach-1',
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle Certified',
    year: '2025',
    type: 'Certification',
    highlight: 'Cloud Architecture & Fundamentals',
  },
  {
    id: 'ach-2',
    title: 'LeetCode Problem Solving',
    issuer: 'LeetCode',
    year: 'Rating 1568',
    type: '350+ Problems Solved',
    highlight: 'Data Structures & Algorithms',
  },
]

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-white text-zinc-900 border-t border-zinc-200/70">
      <div className="w-full px-6 sm:px-12 md:px-20 lg:px-24 max-w-[96rem] mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div data-motion="rise" className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-zinc-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Career // Chronicle
              </span>
            </div>
            <h2 data-motion="title" className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative">
              Experience & Milestones
            </h2>
          </div>
          <p data-motion="rise" className="text-sm sm:text-base text-zinc-500 max-w-md font-light leading-relaxed">
            Professional software engineering tenure, academic foundations at PICT, and competitive problem-solving credentials.
          </p>
        </div>

        {/* Work Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-zinc-200 space-y-12 mb-20">
          <span aria-hidden="true" data-motion="grow" className="absolute -left-px inset-y-0 w-px origin-top bg-zinc-900" />
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-zinc-900 group-hover:bg-zinc-900 group-hover:scale-125 transition-all duration-200" />

              <div data-motion="rise" className="p-7 sm:p-9 rounded-2xl bg-zinc-50/70 border border-zinc-200/80 hover:bg-white hover:border-zinc-300 hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 font-cinzel-decorative">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-zinc-700 mt-0.5">
                      {exp.company} <span className="text-zinc-400">•</span> <span className="text-zinc-500 font-light">{exp.location}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-zinc-200/70 text-zinc-800">
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-600">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Description Bullets from resume */}
                <ul className="space-y-2.5 text-sm text-zinc-600 font-light leading-relaxed mb-6">
                  {exp.description.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="text-zinc-400 mt-1">―</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-200/60">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-white border border-zinc-200 text-xs font-mono text-zinc-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications Grid */}
        <div className="mt-16 pt-12 border-t border-zinc-200/70 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Education Card (7-cols) */}
          <div data-motion="rise" className="lg:col-span-7">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-6 font-mono">
              Academic Foundation
            </h3>
            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-7 sm:p-8 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:bg-white hover:border-zinc-300 transition-all shadow-xs"
              >
                <div className="flex max-sm:flex-wrap items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎓</span>
                    <div>
                      <h4 className="text-lg font-bold text-zinc-900 font-cinzel-decorative">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-zinc-700 font-medium">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white border border-zinc-200 text-zinc-700 whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 font-light mt-3 pl-9">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          {/* Achievements & Certifications (5-cols) */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-6 font-mono">
              Certifications & Highlights
            </h3>
            <div data-motion="group" className="space-y-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:bg-white hover:border-zinc-300 transition-all shadow-xs flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 inline-block mb-1">
                      {ach.type}
                    </span>
                    <h5 className="text-sm font-bold text-zinc-900">
                      {ach.title}
                    </h5>
                    <p className="text-xs text-zinc-500 font-light">
                      {ach.issuer} • {ach.year}
                    </p>
                  </div>
                  <span className="text-lg text-zinc-400">✦</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default ExperienceSection