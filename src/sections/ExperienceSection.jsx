import React from 'react';
import { motion } from 'motion/react';

const experiences = [
  {
    role: "Backend Developer",
    company: "Spandan Technologies PVT. LTD",
    location: "Pune, India",
    date: "Aug 2025 – Feb 2026",
    tags: ["Python", "SQLite FTS5", "Sentence-BERT", "TF-IDF", "REST APIs"],
    points: [
      "Engineered a Plagiarism Pipeline: Built a hybrid backend engine combining TF-IDF + Cosine Similarity for direct copies with Sentence-BERT for semantic paraphrasing detection.",
      "Integrated SQLite FTS5 to filter potential matches to under 100 candidate documents, eliminating slow exhaustive scans and drastically reducing deep AI processing time.",
      "Developed backend logic to compute a weighted similarity score (40% TF-IDF / 60% BERT) and extract categorized risk snippets (High/Medium) for real-time UI highlighting.",
      "Authored robust REST endpoints for automated text cleaning, SHA-256 document hashing, and runtime fallback logic to handle missing GPU dependencies gracefully."
    ]
  },
  {
    role: "Software Developer Intern",
    company: "Virtuebyte",
    location: "Pune, India",
    date: "Aug 2024 – Jan 2025",
    tags: ["React", "Node.js", "JWT", "AWS Lambda", "Agile"],
    points: [
      "Achieved +30% faster page load time by optimizing React components and integrating efficient backend APIs.",
      "Built secure authentication system with JWT, password hashing, and email notifications using Node.js, Express.js, and Nodemailer.",
      "Deployed serverless architecture (AWS Lambda + S3) improving scalability and reducing infrastructure overhead.",
      "Collaborated in Agile team, contributing to code reviews and improving code quality across releases."
    ]
  }
];

const ExperienceSection = ({ id }) => {
  return (
    <section id={id} className="relative min-h-screen w-full bg-zinc-950 py-24 md:py-32 flex flex-col items-center" aria-label="Experience">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl px-6 md:px-16 mb-16 md:mb-24"
      >
        <div className="flex items-center space-x-4 mb-3">
          <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
          <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">My journey so far</span>
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
          EXPERIENCE
        </h2>
      </motion.div>

      <div className="w-full max-w-4xl px-6 md:px-16 relative">
        {/* Timeline line */}
        <div className="absolute left-[1.85rem] md:left-[calc(4rem+2px)] top-0 bottom-0 w-px bg-zinc-800/60" aria-hidden="true" />

        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            className="mb-16 md:mb-24 last:mb-0 relative pl-10 md:pl-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Timeline dot */}
            <div
              className="absolute left-[0.6rem] md:left-[3.25rem] top-[0.45rem] w-3 h-3 rounded-full bg-white border-2 border-zinc-950 ring-4 ring-zinc-900 z-10"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-zinc-500 text-[10px] font-mono tracking-[0.2em] uppercase">{exp.date}</span>
              <span className="flex-1 h-px bg-zinc-800/50 hidden sm:block" aria-hidden="true"></span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">{exp.role}</h3>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="text-zinc-300 font-medium text-sm">{exp.company}</span>
              <span className="w-1 h-1 bg-zinc-600 rounded-full" aria-hidden="true"></span>
              <span className="text-zinc-500 text-sm">{exp.location}</span>
            </div>

            <ul className="space-y-3 mb-6">
              {exp.points.map((point, pIdx) => (
                <li key={pIdx} className="flex space-x-3 group">
                  <div className="mt-[0.45rem] w-1 h-1 bg-zinc-600 rounded-full shrink-0 group-hover:bg-zinc-300 transition-colors" aria-hidden="true" />
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base group-hover:text-zinc-200 transition-colors">
                    {point}
                  </p>
                </li>
              ))}
            </ul>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2" aria-label="Technologies used">
              {exp.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-500 text-[10px] uppercase tracking-wider rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

        {/* End marker */}
        <div className="flex items-center gap-3 pt-8 pl-10 md:pl-16" aria-hidden="true">
          <span className="w-3 h-px bg-zinc-700"></span>
          <span className="text-zinc-700 font-mono text-[10px] tracking-[0.2em]">EOF</span>
          <span className="flex-1 h-px bg-zinc-800/30"></span>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
