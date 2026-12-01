import { useState, useEffect } from 'react';
import { Download, Eye, Phone, ShieldCheck, Cpu, Sparkles, ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import avatarImg from '../assets/avatar.jpg';

const ROLES = [
  'Full-Stack MERN Developer',
  'Frontend Engineer • NIT Jamshedpur',
  'Real-Time & WebRTC Architect',
  'Blockchain Access Control UI Dev',
];

const TECH_HIGHLIGHTS = [
  'React 19 & Vite',
  'Node.js & Express 5',
  'Hyperledger Fabric UI',
  'BLS12-381 mcl-wasm',
  'Socket.io & LiveKit SFU',
  'Document RAG & Gemini',
  'MongoDB & Redis',
  'Razorpay HMAC & PDFKit',
];

const MARQUEE_ITEMS = [
  'WebRTC P2P + Coturn TURN',
  'LiveKit O(N) SFU',
  'Hyperledger Fabric Gateway',
  'BLS12-381 BGW05 Pairing WASM',
  'BullMQ + 768-dim Vector RAG',
  'Razorpay HMAC-SHA256',
  'PDFKit GST Invoicing',
  'Cloudinary CDN Streaming',
  'Web Crypto RSA-OAEP + AES-GCM',
  'Vitest 23/23 Verified',
];

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(75);

  // Subtle 3D tilt for the avatar card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [8, -8]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-8, 8]), { stiffness: 180, damping: 20 });

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % ROLES.length;
      const fullWord = ROLES[i];

      if (isDeleting) {
        setText(fullWord.substring(0, text.length - 1));
        setTypingSpeed(36);
      } else {
        setText(fullWord.substring(0, text.length + 1));
        setTypingSpeed(68);
      }

      if (!isDeleting && text === fullWord) {
        setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 84;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  const handleAvatarMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleAvatarMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="home" className="min-h-[92vh] flex flex-col justify-center relative pt-24 pb-6 overflow-hidden">
      {/* Floating Animated Tech Nodes */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 left-6 md:left-16 opacity-30 dark:opacity-20"
        >
          <div className="glass p-3 rounded-2xl flex items-center justify-center text-sky-500 shadow-lg">
            <svg className="w-9 h-9 animate-spin-slow" viewBox="0 0 841.9 595.3">
              <path
                fill="currentColor"
                d="M666.3 296.5c0-32.5-40.7-63.3-103.1-82.4 14.4-63.6 8-114.2-20.2-130.4-22.2-12.8-57.5 1.5-98.5 35.6-59.5-39.7-124.7-39.8-140.6-29.7-27.3 17.5-31.2 68.9-15.5 131.6-62.2 19.3-102.3 50.1-102.3 82.4 0 32.5 40.7 63.3 103.1 82.4-14.4 63.6-8 114.2 20.2 130.4 22.2 12.8 57.5-1.5 98.5-35.6 59.5 39.7 124.7 39.8 140.6 29.7 27.3-17.5 31.2-68.9 15.5-131.6 62.2-19.3 102.3-50.1 102.3-82.4zm-343.8 0c0-29.4 35.7-57.8 90.1-75.7 14.3 54.9 37.1 104.9 65.6 145.4-53.7-18.4-85.7-44.5-85.7-69.7zm245.5-181.7c18.2 10.5 22 45.4 10.3 97-40.2-12.3-84.6-20.8-129.5-24.8 28-36.8 68.3-80.1 119.2-72.2zm-289.4 0c50.8-7.9 91.2 35.4 119.2 72.2-44.9 4-89.3 12.5-129.5 24.8-11.7-51.6-7.9-86.5 10.3-97zm-32.7 257.4c0-25.2 32-51.3 85.7-69.7 28.5 40.5 51.3 90.5 65.6 145.4-54.4-17.9-90.1-46.3-90.1-75.7zm245.5 181.7c-50.8 7.9-91.2-35.4-119.2-72.2 44.9-4 89.3-12.5 129.5-24.8 11.7 51.6 7.9 86.5-10.3 97zm10.3-247.9c41.3 3.7 80.5 10.8 115.9 20.6-28 39.9-50.2 88.5-63.7 142.1-13.5-53.6-35.8-102.2-63.7-142.1 35.4-9.8 74.6-16.9 111.5-20.6zm132.8 66.2c54.4 17.9 90.1 46.3 90.1 75.7 0 25.2-32 51.3-85.7 69.7-28.5-40.5-51.3-90.5-65.6-145.4zm-32.7 181.7c-18.2-10.5-22-45.4-10.3-97 40.2 12.3 84.6 20.8 129.5 24.8-28 36.8-68.3 80.1-119.2 72.2z"
              />
            </svg>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:flex absolute bottom-28 right-12 opacity-25 dark:opacity-20"
        >
          <div className="glass px-3 py-2 rounded-2xl font-mono text-xs font-bold text-emerald-500 shadow-lg">
            BLS12-381 WASM
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Intro Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1"
        >
          {/* Status + Internship Pill */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-cyan-500/30 shadow-sm">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-cyan-300">
                Open to Full-Stack & Frontend Roles
              </span>
            </div>

            <button
              onClick={() => handleScrollTo('experience')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-500/15 transition-colors cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>NIT Jamshedpur Intern (2026)</span>
              <ArrowUpRight size={13} />
            </button>
          </motion.div>

          {/* Headline & Kinetic Typewriter */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h3 className="text-base sm:text-lg font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span>Hey there, I am</span>
            </h3>
            <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Raju <span className="text-gradient-animated">Kumar</span>
            </h1>
            <div className="h-10 sm:h-12 flex items-center">
              <span className="text-xl sm:text-3xl font-bold text-gradient">
                {text}
              </span>
              <span className="w-[3px] h-6 sm:h-8 ml-1.5 bg-cyan-500 dark:bg-cyan-400 animate-cursor-blink rounded-full" />
            </div>
          </motion.div>

          {/* Updated Bio Paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed font-normal"
          >
            I engineer production-ready <strong className="text-slate-900 dark:text-white">MERN & React 19</strong> ecosystems spanning{' '}
            <strong className="text-indigo-600 dark:text-cyan-300 font-semibold">TalkSphere</strong> (WebRTC + LiveKit SFU calling, Redis/BullMQ Document RAG & QR auth),{' '}
            <strong className="text-indigo-600 dark:text-cyan-300 font-semibold">Glam-Beauty</strong> (3-repo commerce, Razorpay HMAC-SHA256 & Recharts analytics), and{' '}
            <strong className="text-emerald-600 dark:text-emerald-300 font-semibold">NIT Jamshedpur&apos;s Blockchain Healthcare Access Control</strong> frontend (Hyperledger Fabric, IPFS &amp; BLS12-381 WASM).
          </motion.p>

          {/* Quick Tech Badge Highlights */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-1">
            {TECH_HIGHLIGHTS.map((badge, idx) => (
              <motion.span
                key={idx}
                whileHover={{ y: -2, scale: 1.04 }}
                className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/90 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-default"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>

          {/* Social Links & Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleScrollTo('projects')}
              className="inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold shadow-lg shadow-indigo-600/25 hover:shadow-cyan-500/25 transition-all cursor-pointer"
            >
              <Eye size={18} />
              <span>Explore Projects</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="/raju_resume.pdf"
              download="Raju_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Raju Kumar Resume PDF"
              className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl glass border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold hover:border-cyan-500/40 transition-all"
            >
              <Download size={18} />
              <span>Resume</span>
            </motion.a>

            <div className="flex items-center space-x-2.5 sm:ml-2">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.94 }}
                href="https://github.com/raju95yadav"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800/80 text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-300"
                aria-label="GitHub Profile"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.linkedin.com/in/raju-kumar-774497334"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800/80 text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-300"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.94 }}
                href="tel:+919576207053"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800/80 text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-300"
                aria-label="Call Raju"
                title="+91 9576207053"
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Photo Column: Interactive 3D Tilt & Floating Spec Chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <motion.div
            onMouseMove={handleAvatarMouseMove}
            onMouseLeave={handleAvatarMouseLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 group cursor-pointer"
          >
            {/* Pulsing Orbital Rings */}
            <div className="absolute -inset-6 rounded-full border border-dashed border-indigo-500/20 dark:border-cyan-400/20 animate-spin-slow pointer-events-none" />
            <div className="absolute -inset-10 rounded-full border border-dotted border-cyan-500/15 dark:border-indigo-400/15 animate-spin-reverse-slow pointer-events-none" />

            {/* Soft Ambient Radial Aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-600/35 via-sky-500/20 to-emerald-400/30 rounded-3xl blur-2xl opacity-65 group-hover:opacity-95 transition-opacity duration-700" />

            {/* Main Picture Frame */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-slate-200/80 dark:border-cyan-500/30 shadow-2xl glass p-3">
              <img
                src={avatarImg}
                alt="Raju Kumar"
                className="w-full h-full object-cover rounded-2xl filter brightness-95 contrast-105 select-none group-hover:scale-[1.03] transition-transform duration-500"
                loading="eager"
              />
              <div className="absolute inset-3 rounded-2xl bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white pointer-events-none">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-white/10 text-[11px] font-semibold">
                  <Cpu size={13} className="text-cyan-400" />
                  <span>3 Major Ecosystems</span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-emerald-200 text-[11px] font-bold">
                  <Sparkles size={12} />
                  <span>NITJSR &apos;26</span>
                </div>
              </div>
            </div>

            {/* Floating Spec Badge Top-Left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-3 -left-4 px-3 py-1.5 rounded-2xl glass border border-indigo-400/30 shadow-xl items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-cyan-300"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>React 19 + Node 22</span>
            </motion.div>

            {/* Floating Spec Badge Bottom-Right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="hidden sm:flex absolute -bottom-3 -right-4 px-3 py-1.5 rounded-2xl glass border border-emerald-400/30 shadow-xl items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-300"
            >
              <ShieldCheck size={14} />
              <span>Hyperledger + WebRTC</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Live Engineering Ticker Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mt-14 pt-6 border-t border-slate-200/60 dark:border-slate-800/70 overflow-hidden relative"
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 dark:from-[#070b14] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-50 dark:from-[#070b14] to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee marquee-track gap-4">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-slate-200/70 dark:border-slate-800/80 text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
