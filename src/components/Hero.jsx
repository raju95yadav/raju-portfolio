import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import avatarImg from '../assets/avatar.jpg';

const DOMAIN_TAGS = [
  'FULL-STACK MERN',
  'REAL-TIME WEBRTC',
  'BLOCKCHAIN UI',
];

const ORBIT_BADGES = [
  { label: 'React 19', x: -18, y: -14, pos: 'top-6 -left-6 sm:-left-10' },
  { label: 'Node.js', x: 18, y: -12, pos: 'top-14 -right-5 sm:-right-9' },
  { label: 'WebRTC', x: -16, y: 12, pos: 'bottom-24 -left-5 sm:-left-9' },
  { label: 'Hyperledger', x: 14, y: 14, pos: 'bottom-28 -right-4 sm:-right-8' },
];

const Hero = () => {
  const [isPortraitHovered, setIsPortraitHovered] = useState(false);

  // Subtle 3D tilt physics for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });
  const imgTranslateX = useSpring(useTransform(mouseX, [-160, 160], [-6, 6]), {
    stiffness: 160,
    damping: 22,
  });
  const imgTranslateY = useSpring(useTransform(mouseY, [-180, 180], [-6, 6]), {
    stiffness: 160,
    damping: 22,
  });

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: 'smooth',
      });
    }
  };

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handlePortraitLeave = () => {
    setIsPortraitHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-2rem)] flex flex-col justify-between pt-20 sm:pt-24 pb-4 relative"
    >
      {/* Main Asymmetric Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-4 sm:py-8">
        {/* LEFT COLUMN: Handwritten Script + Giant Name + Pitch + Sharp CTA */}
        <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
          {/* Animated Handwritten Script with Live Fountain Pen + Angled Underline */}
          <div className="relative inline-block pt-2 pb-3 select-none">
            <div className="relative inline-flex items-center">
              {/* Text revealed left-to-right as the pen writes */}
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-3xl sm:text-4xl md:text-[2.65rem] font-bold text-[#111111] tracking-normal leading-none -rotate-3 pr-2"
              >
                Full-Stack Developer
              </motion.div>

              {/* Fountain Pen Nib Icon gliding across during the write animation */}
              <motion.div
                initial={{ x: -230, y: 12, opacity: 0, rotate: -18 }}
                animate={{
                  x: [-230, -110, 0, 12],
                  y: [12, 4, -2, -16],
                  opacity: [0, 1, 1, 0],
                  rotate: [-18, -12, -16, -24],
                }}
                transition={{ duration: 1.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none hidden sm:block text-[#111111]"
                aria-hidden="true"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19l7-7 3 3-7 7-3-3z" />
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                  <path d="M2 2l7.586 7.586" />
                  <circle cx="11" cy="11" r="2" />
                </svg>
              </motion.div>
            </div>

            {/* Angled Hand-Drawn SVG Underline */}
            <svg
              viewBox="0 0 280 22"
              className="w-56 sm:w-72 h-5 -mt-1 -rotate-2 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 4 14 Q 120 4 274 10"
                stroke="#111111"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          {/* Giant Stacked Black Display Name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-[3.75rem] sm:text-[5rem] lg:text-[5.75rem] font-extrabold tracking-[-0.04em] text-[#111111] leading-[0.94]">
              <span className="block">Raju</span>
              <span className="block">Kumar</span>
            </h1>
          </motion.div>

          {/* Concise 2-Line Editorial Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#5A5852] max-w-xl leading-relaxed space-y-0.5"
          >
            <p className="text-[#111111] font-medium">
              MERN, React 19, WebRTC &amp; Hyperledger Fabric UI.
            </p>
            <p>I build systems that scale beyond localhost.</p>
          </motion.div>

          {/* Sharp Rectangular Bordered Tags (1px solid #111111, zero border-radius) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-2.5 pt-1"
          >
            {DOMAIN_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 border border-[#111111] bg-[#F7F6F2] text-[#111111] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] rounded-none"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Primary Solid Black Rectangular Button + Secondary Bordered Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <motion.button
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleScrollTo('projects')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] rounded-none font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <span>See Architecture</span>
              <ArrowRight size={15} />
            </motion.button>

            <a
              href="/raju_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3.5 bg-[#F7F6F2] text-[#111111] border border-[#111111] rounded-none font-mono text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
            >
              <FileText size={14} />
              <span>Resume</span>
            </a>

            <a
              href="https://github.com/raju95yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-3.5 bg-transparent text-[#111111] border border-[#D4D2CA] rounded-none font-mono text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#111111] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Tall White-Backed Portrait Box + Orbiting Tech Badges + Rotating Stamp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <motion.div
            onMouseEnter={() => setIsPortraitHovered(true)}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative w-72 h-[22rem] sm:w-80 sm:h-[26rem] lg:w-[23rem] lg:h-[29rem] bg-[#FFFFFF] border border-[#111111] rounded-none p-3 sm:p-4 select-none group cursor-pointer"
          >
            {/* Inner Portrait Image Viewport */}
            <div className="relative w-full h-full overflow-hidden bg-[#F7F6F2] border border-[#D4D2CA]">
              <motion.img
                src={avatarImg}
                alt="Raju Kumar Portrait"
                style={{ x: imgTranslateX, y: imgTranslateY }}
                animate={{
                  scale: isPortraitHovered ? 1.05 : 1,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover object-top contrast-[1.03] transition-[filter] duration-500"
                loading="eager"
              />

              {/* Subtle Editorial Corner Frame Accent */}
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#FFFFFF]/90 border border-[#111111] font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111]">
                GGV CSE &apos;27
              </div>
            </div>

            {/* Orbiting Minimal Tech Badges (emerge cleanly around frame on hover) */}
            {ORBIT_BADGES.map((badge, idx) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.85, x: 0, y: 0 }}
                animate={
                  isPortraitHovered
                    ? { opacity: 1, scale: 1, x: badge.x, y: badge.y }
                    : { opacity: 0, scale: 0.85, x: 0, y: 0 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: idx * 0.04,
                }}
                className={`hidden sm:flex items-center gap-1.5 absolute ${badge.pos} z-20 px-2.5 py-1 bg-[#111111] text-[#F4F3EE] border border-[#111111] font-mono text-[10px] font-bold uppercase tracking-wider shadow-md pointer-events-none`}
              >
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                <span>{badge.label}</span>
              </motion.div>
            ))}

            {/* Bottom-Right Rotating Circular SVG Stamp Badge */}
            <div
              className="absolute -bottom-5 -right-4 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#111111] text-[#F4F3EE] border-2 border-[#F4F3EE] shadow-lg flex items-center justify-center z-30"
              aria-label="Open for Work SDE Frontend Stamp"
            >
              <motion.svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              >
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#F4F3EE"
                  fontSize="8.2"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.65"
                >
                  <textPath href="#heroStampCircle" startOffset="0%">
                    OPEN FOR WORK • SDE • FRONTEND •
                  </textPath>
                </text>
              </motion.svg>
              <span className="absolute font-mono text-[11px] sm:text-xs font-extrabold tracking-widest text-[#F4F3EE]">
                SDE
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM HERO STATUS STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="mt-8 border-t border-b border-[#D4D2CA] py-3.5 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852]"
      >
        <div className="text-center sm:text-left font-semibold text-[#111111]">
          FULL-STACK ENGINEER
        </div>

        <div className="flex items-center justify-center gap-2 font-semibold text-[#111111]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span>OPEN TO FULL-STACK / FRONTEND ROLES</span>
        </div>

        <div className="text-center sm:text-right">
          <button
            onClick={() => handleScrollTo('about')}
            className="hover:text-[#111111] transition-colors cursor-pointer font-semibold"
          >
            (SCROLL ↓)
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
