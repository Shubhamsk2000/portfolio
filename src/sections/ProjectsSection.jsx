import React from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import paper_wise_sc from '../assets/paper-wise-sc.png';
import direct_drop_sc from '../assets/direct-drop-sc.png';

const projects = [
  {
    title: "PaperWise",
    subtitle: "AI-Powered RAG PDF Chat",
    description: "An AI-powered RAG platform using the MERN stack and LangChain, enabling context-aware queries against uploaded PDFs. Reduced processing latency with an async ingestion pipeline using Redis and BullMQ, and semantic retrieval via MongoDB Vector Search.",
    stack: ["React", "Node.js", "MongoDB", "LangChain", "Redis", "BullMQ"],
    link: "https://paper-wise.vercel.app/",
    github: null,
    image: paper_wise_sc,
    imageAlt: "PaperWise – AI PDF chat application screenshot"
  },
  {
    title: "DirectDrop",
    subtitle: "Real-Time P2P File Sharing",
    description: "Full-stack peer-to-peer file sharing app with React and Node.js, using WebRTC and Socket.io. Features chunked multi-file streaming, per-file progress tracking, and STUN-based peer negotiation — no server storage required.",
    stack: ["React", "Node.js", "WebRTC", "Socket.io", "Express.js"],
    link: "https://direct-drop.vercel.app/",
    github: null,
    image: direct_drop_sc,
    imageAlt: "DirectDrop – P2P file sharing application screenshot"
  },
  {
    title: "Proxy Server",
    subtitle: "Multithreaded C++ TCP Proxy",
    description: "A multithreaded TCP proxy server in C++ on Linux using POSIX sockets for concurrent client handling. Implemented LRU cache with STL (unordered_map + doubly-linked list) to reduce network round-trips and improve response latency.",
    stack: ["C++", "Linux", "POSIX Sockets", "LRU Cache", "STL"],
    link: null,
    github: "https://github.com/Shubhamsk2000/proxy_webserver",
    image: null,
    imageAlt: "Proxy Web Server – C++ multithreaded server"
  }
];

const ProjectsSection = ({ id }) => {
  return (
    <section id={id} className="relative min-h-screen w-full bg-zinc-950 py-24 md:py-32 flex flex-col items-center" aria-label="Projects">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl px-6 md:px-16 mb-16 md:mb-24"
      >
        <div className="flex items-center space-x-4 mb-3">
          <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
          <span className="text-zinc-500 text-[10px] font-mono tracking-[0.3em] uppercase">Featured Work</span>
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
          PROJECTS
        </h2>
      </motion.div>

      <div className="w-full max-w-7xl px-6 md:px-16 space-y-24 md:space-y-36">
        {projects.map((project, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={`project-${idx}`}
              className="w-full flex flex-col md:flex-row relative items-center gap-10 lg:gap-20"
            >

              {/* Text column */}
              <div className={`w-full md:w-1/2 flex flex-col z-20 ${!isEven ? 'md:order-2' : 'md:order-1'}`}>
                <div className="flex items-center space-x-4 mb-5">
                  <span className="w-8 h-[2px] bg-white" aria-hidden="true"></span>
                  <span className="text-zinc-400 font-mono tracking-widest text-sm">0{idx + 1}</span>
                </div>

                <motion.p
                  className="text-zinc-500 text-xs font-mono tracking-[0.2em] uppercase mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  {project.subtitle}
                </motion.p>

                <motion.h3
                  className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5 tracking-tight leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {project.title.toUpperCase()}
                </motion.h3>

                <motion.p
                  className="text-zinc-400 leading-relaxed text-sm lg:text-base mb-8 pl-4 border-l border-zinc-800"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {project.description}
                </motion.p>

                <motion.div
                  className="flex items-center gap-3 mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} live demo`}
                      className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 active:scale-95 hover:scale-105 transition-all shadow-lg"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="flex items-center gap-2 border border-zinc-700 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 hover:border-zinc-500 active:scale-95 hover:scale-105 transition-all"
                    >
                      <i className="fab fa-github" aria-hidden="true"></i>
                      GitHub
                    </a>
                  )}
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  aria-label="Technologies used"
                >
                  {project.stack.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-zinc-900 border border-zinc-800/80 text-zinc-400 text-[10px] uppercase tracking-wider rounded-full hover:border-zinc-600 hover:text-zinc-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Image column */}
              <div className={`w-full md:w-1/2 relative z-10 ${!isEven ? 'md:order-1' : 'md:order-2'}`}>
                <motion.div
                  className="w-full aspect-[4/3] relative shadow-2xl rounded-2xl overflow-hidden border border-zinc-800/60 group"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8 }}
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent opacity-40 group-hover:opacity-0 transition-opacity duration-500" aria-hidden="true"></div>
                    </>
                  ) : (
                    /* Proxy server — no screenshot, show stylised placeholder */
                    <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center p-8 relative overflow-hidden">
                      {/* Subtle grid */}
                      <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                      }} aria-hidden="true" />
                      <div className="relative z-10 text-center">
                        <div className="font-mono text-zinc-600 text-xs tracking-widest uppercase mb-4">C++ / Linux</div>
                        <pre className="text-left text-zinc-500 font-mono text-xs leading-relaxed bg-zinc-950/80 rounded-xl p-5 border border-zinc-800 select-none">
{`// LRU Cache
class LRUCache {
  unordered_map<int, Node*> map;
  void evict() {
    // O(1) eviction
    removeFromTail();
  }
};`}
                        </pre>
                        <div className="mt-4 text-zinc-700 font-mono text-[10px] tracking-wider">POSIX · SOCKETS · THREADS</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.07] rounded-2xl pointer-events-none" aria-hidden="true"></div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
