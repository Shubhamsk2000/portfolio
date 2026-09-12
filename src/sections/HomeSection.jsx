import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const HomeSection = ({ id }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isMobile, setIsMobile] = useState(false);
  const [hasGyro, setHasGyro] = useState(false);
  const sectionRef = useRef(null);

  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Clamp parallax transforms to prevent overflow
  const moonX = useTransform(smoothX, value => Math.max(-20, Math.min(20, value * 1.5)));
  const moonY = useTransform(smoothY, value => Math.max(-20, Math.min(20, value * 1.5)));
  const glow1X = useTransform(smoothX, value => Math.max(-12, Math.min(12, value * 0.8)));
  const glow1Y = useTransform(smoothY, value => Math.max(-12, Math.min(12, value * 0.8)));
  const glow2X = useTransform(smoothX, value => Math.max(-8, Math.min(8, value * 0.3)));
  const glow2Y = useTransform(smoothY, value => Math.max(-8, Math.min(8, value * 0.3)));

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      // Try gyroscope on mobile
      const handleOrientation = (e) => {
        if (e.gamma !== null && e.beta !== null) {
          setHasGyro(true);
          const x = Math.max(-15, Math.min(15, e.gamma / 4));
          const y = Math.max(-15, Math.min(15, (e.beta - 40) / 4));
          mouseX.set(x);
          mouseY.set(y);
        }
      };

      if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', handleOrientation, { passive: true });
        return () => window.removeEventListener('deviceorientation', handleOrientation);
      }
    } else {
      // Desktop: mouse tracking
      const handleMouseMove = (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 25;
        const y = (window.innerHeight / 2 - e.clientY) / 25;
        mouseX.set(x);
        mouseY.set(y);
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [isMobile, mouseX, mouseY]);

  // On mobile without gyro, circles use CSS float animation (defined in index.css)
  const useCssFloat = isMobile && !hasGyro;

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-start overflow-hidden"
      aria-label="Hero section"
    >

      {/* Background parallax orb */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block" aria-hidden="true">
        {/*
          Centering technique (same as original):
          - Container is positioned at top-[38%] left-1/2 (or md variants) with -translate
          - It has `flex items-center justify-center`
          - The LAST moon div is `relative` (not absolute) → gives the container its W×H
          - All other layers are `absolute` → they center inside the flex container
        */}
        <div className="absolute top-[38%] md:top-1/2 left-1/2 md:left-3/4 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center">

          {/* Outer soft glow */}
          {useCssFloat ? (
            <div className="glow2-float absolute w-[130vw] md:w-[800px] aspect-square rounded-full bg-white/[0.06]" />
          ) : (
            <motion.div
              style={{ x: glow2X, y: glow2Y }}
              className="absolute w-[130vw] md:w-[800px] aspect-square rounded-full bg-white/[0.06]"
            />
          )}

          {/* Mid glow */}
          {useCssFloat ? (
            <div className="glow1-float absolute w-[100vw] md:w-[600px] aspect-square rounded-full bg-white/[0.12]" />
          ) : (
            <motion.div
              style={{ x: glow1X, y: glow1Y }}
              className="absolute w-[100vw] md:w-[600px] aspect-square rounded-full bg-white/[0.12]"
            />
          )}

          {/* Moon base — absolute layer */}
          {useCssFloat ? (
            <div className="moon-float absolute w-[80vw] md:w-[440px] aspect-square rounded-full bg-zinc-200" style={{ willChange: 'transform' }} />
          ) : (
            <motion.div
              style={{ x: moonX, y: moonY, willChange: 'transform' }}
              className="absolute w-[80vw] md:w-[440px] aspect-square rounded-full bg-zinc-200"
            />
          )}

          {/* Moon overlay — RELATIVE so container gets size (centering anchor) */}
          {useCssFloat ? (
            <div className="moon-float relative w-[80vw] md:w-[440px] aspect-square rounded-full bg-gradient-to-br from-white/90 to-transparent mix-blend-overlay" style={{ willChange: 'transform' }} />
          ) : (
            <motion.div
              style={{ x: moonX, y: moonY, willChange: 'transform' }}
              className="relative w-[80vw] md:w-[440px] aspect-square rounded-full bg-gradient-to-br from-white/90 to-transparent mix-blend-overlay"
            />
          )}
        </div>
      </div>


      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-end md:justify-center min-h-screen pb-16 md:pb-0 pt-36 md:pt-0">

        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-8 h-px bg-zinc-500" aria-hidden="true"></span>
              <span className="text-zinc-400 text-[10px] font-mono tracking-[0.3em] uppercase">Fullstack Developer</span>
            </div>

            <h1 className="text-[15vw] sm:text-[13vw] md:text-8xl lg:text-[7rem] xl:text-[8rem] font-black tracking-tighter text-white mb-8 leading-[0.88]">
              SHUBHAM <br /> KONDHALKAR
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <div className="h-px w-16 bg-zinc-700 mb-6" aria-hidden="true"></div>
            <p className="text-zinc-400 text-base md:text-lg lg:text-xl font-light max-w-md leading-relaxed mb-8">
              Building scalable APIs, seamless UIs, and everything in between.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-black px-7 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs hover:bg-zinc-200 active:scale-95 hover:scale-105 transition-all flex items-center justify-center shadow-xl"
              >
                Resume
              </a>
              <button
                onClick={() => {
                  const el = document.getElementById('projects');
                  if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
                }}
                className="bg-zinc-900/70 backdrop-blur-sm border border-zinc-700 text-white px-7 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs hover:border-zinc-400 hover:bg-zinc-800 active:scale-95 hover:scale-105 transition-all flex items-center justify-center shadow-xl"
              >
                View Projects
              </button>
            </div>

            <div className="flex flex-wrap gap-y-4 gap-x-8 items-start text-[10px] font-mono text-zinc-600 uppercase tracking-[0.15em] border-t border-zinc-800/50 pt-6 max-w-lg">
              <div className="flex flex-col space-y-1.5">
                <span className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" aria-hidden="true"></span>
                  <span className="text-zinc-300">Available</span>
                </span>
                <span>Pune, India</span>
              </div>
              <div className="flex flex-col space-y-1.5">
                <span className="text-zinc-400">Stack</span>
                <span>React / Node / C++</span>
              </div>
              <div className="flex flex-col space-y-1.5">
                <span className="text-zinc-400">Focus</span>
                <span>Backend &amp; Systems</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 flex items-center space-x-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="text-zinc-600 text-[10px] font-mono tracking-[0.2em] uppercase" aria-hidden="true">Connect —</span>
          <a
            href="https://github.com/Shubhamsk2000"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-zinc-500 hover:text-white hover:-translate-y-1 active:scale-90 transition-all"
          >
            <i className="fab fa-github text-lg" aria-hidden="true"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/shubham-kondhalkar/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-zinc-500 hover:text-white hover:-translate-y-1 active:scale-90 transition-all"
          >
            <i className="fab fa-linkedin text-lg" aria-hidden="true"></i>
          </a>
          <a
            href="mailto:skondhalkar316@gmail.com"
            aria-label="Send email"
            className="text-zinc-500 hover:text-white hover:-translate-y-1 active:scale-90 transition-all"
          >
            <i className="fas fa-envelope text-lg" aria-hidden="true"></i>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-6 md:left-16 flex items-center space-x-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center space-y-1">
            <div className="w-px h-8 bg-gradient-to-b from-transparent to-zinc-500"></div>
            <div className="w-px h-4 bg-gradient-to-b from-zinc-500 to-transparent animate-bounce"></div>
          </div>
          <span className="text-zinc-600 text-[9px] font-mono tracking-[0.3em] uppercase rotate-0">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeSection;
