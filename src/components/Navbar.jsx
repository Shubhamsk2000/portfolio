import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ sectionNames, sectionIds, activeId, navigateTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (id) => {
    setIsOpen(false);
    navigateTo(id);
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 w-full z-50 py-5 px-6 md:px-12 flex justify-between items-center transition-all duration-500 ${
          scrolled
            ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 shadow-2xl shadow-black/20'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <button
          onClick={() => handleNavClick('home')}
          className="text-xl font-black tracking-tight text-white hover:text-zinc-300 transition-colors"
          aria-label="Go to top"
        >
          SK.
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1" role="menubar">
          {sectionNames.map((name, idx) => {
            const id = sectionIds[idx];
            const isActive = activeId === id;
            return (
              <button
                key={id}
                role="menuitem"
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 py-2 text-xs tracking-widest uppercase font-medium transition-colors duration-300 rounded-full ${
                  isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-white hover:text-zinc-300 transition-colors rounded-lg hover:bg-white/10"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-zinc-950/97 backdrop-blur-2xl flex flex-col justify-center items-center md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-white/[0.02] pointer-events-none" />

            <div className="flex flex-col space-y-2 items-center w-full px-8">
              {sectionNames.map((name, idx) => {
                const id = sectionIds[idx];
                const isActive = activeId === id;
                return (
                  <motion.button
                    key={id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleNavClick(id)}
                    className={`w-full text-center py-4 text-3xl font-black tracking-tight uppercase transition-colors duration-300 border-b border-zinc-800/30 last:border-0 ${
                      isActive ? 'text-white' : 'text-zinc-600 hover:text-zinc-300'
                    }`}
                  >
                    {name}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
