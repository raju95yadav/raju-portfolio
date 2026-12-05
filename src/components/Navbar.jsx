import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { index: '01', label: 'About', id: 'about' },
  { index: '02', label: 'Projects', id: 'projects' },
  { index: '03', label: 'Experience', id: 'experience' },
  { index: '04', label: 'Achievements', id: 'achievements' },
  { index: '05', label: 'Skills', id: 'skills' },
  { index: '06', label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 150;
      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 bg-[#F4F3EE]/95 backdrop-blur-sm border-b border-[#D4D2CA] transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_1px_0_0_#D4D2CA]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
          {/* Left: Crisp Uppercase Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#111111] hover:opacity-75 transition-opacity cursor-pointer"
            title="Return to top"
          >
            RAJU KUMAR
          </a>

          {/* Right: Minimalist Two-Line Hamburger Button (=) */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="w-10 h-10 -mr-2 flex flex-col items-center justify-center gap-1.5 text-[#111111] hover:opacity-70 transition-opacity cursor-pointer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="block w-6 h-[1.75px] bg-[#111111] origin-center"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="block w-6 h-[1.75px] bg-[#111111] origin-center"
            />
          </button>
        </div>
      </header>

      {/* Slide-Over Full-Height Editorial Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#111111]/35 backdrop-blur-[2px]"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md h-full bg-[#F4F3EE] border-l border-[#111111] flex flex-col justify-between px-6 sm:px-10 py-6 overflow-y-auto"
              aria-label="Primary Navigation"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-[#D4D2CA]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5A5852]">
                  INDEX / NAVIGATION
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111] px-2.5 py-1 border border-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                  aria-label="Close navigation drawer"
                >
                  CLOSE ×
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="my-auto py-8 divide-y divide-[#D4D2CA] border-y border-[#D4D2CA]">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 + idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex items-center justify-between py-4 text-[#111111] hover:pl-2 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#5A5852] group-hover:text-[#111111]">
                          {link.index}
                        </span>
                        <span
                          className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                            isActive ? 'underline decoration-2 underline-offset-4' : ''
                          }`}
                        >
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#5A5852] group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </motion.a>
                  );
                })}

                {/* Resume Link */}
                <motion.a
                  href="/raju_resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.06 + NAV_LINKS.length * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex items-center justify-between py-4 text-[#111111] hover:pl-2 transition-all duration-200"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#5A5852] group-hover:text-[#111111]">
                      07
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Resume
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 border border-[#111111] bg-[#111111] text-[#F4F3EE]">
                    PDF ↗
                  </span>
                </motion.a>
              </nav>

              {/* Drawer Footer Metadata */}
              <div className="pt-5 border-t border-[#D4D2CA] flex flex-col gap-2 font-mono text-[11px] text-[#5A5852]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#111111] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    OPEN TO FULL-STACK / FRONTEND ROLES
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>pansariraju489@gmail.com</span>
                  <span>GGV BILASPUR • CSE &apos;27</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
