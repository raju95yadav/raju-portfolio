import { useState, useEffect } from 'react';
import { ArrowRight, Layers, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const STACK_CARDS = [
  {
    id: 'nitjsr',
    tag: '2-MO SUMMER INTERN',
    metric: '2 Mos',
    title: 'Summer Research Intern @ NIT Jamshedpur',
    detail: 'Visiting Intern from GGV Bilaspur • Fabric Healthcare UI',
    accentBg: 'bg-[#111111] text-[#F4F3EE]',
    icon: <ShieldCheck size={16} />,
    restRotate: -3,
  },
  {
    id: 'talksphere',
    tag: 'LOAD BENCHMARK',
    metric: '2,000 VUs',
    title: 'TalkSphere Audited Load (0% Socket Drops)',
    detail: 'LiveKit O(N) SFU • Coturn TURN • BullMQ 768-dim RAG',
    accentBg: 'bg-[#C81E1E] text-[#FFFFFF]',
    icon: <Cpu size={16} />,
    restRotate: 2,
  },
  {
    id: 'glambeauty',
    tag: 'MULTI-REPO ECOSYSTEM',
    metric: '3 Repos',
    title: 'Glam-Beauty Decoupled Storefront, Admin & API',
    detail: 'React 19 + Recharts Admin • Razorpay HMAC • PDFKit GST',
    accentBg: 'bg-[#111111] text-[#F4F3EE]',
    icon: <Layers size={16} />,
    restRotate: -1.5,
  },
  {
    id: 'vitest',
    tag: 'AUTOMATED QA',
    metric: '23 / 23',
    title: 'Vitest + RTL Automated QA Suites Passing',
    detail: '7 Suites • Web Crypto RSA/AES Tests • 0 Failed / 0 Skipped',
    accentBg: 'bg-[#047857] text-[#FFFFFF]',
    icon: <CheckCircle2 size={16} />,
    restRotate: 3,
  },
];

const METRICS_STRIP = [
  { value: '3+', label: 'Flagship Systems' },
  { value: '2 Mos', label: 'Summer Intern @ NITJSR' },
  { value: '23/23', label: 'Vitest Suites' },
  { value: '7.65', label: 'B.Tech CGPA (Sem V)' },
  { value: 'GGV CSE', label: 'Bilaspur (2023–2027)' },
];

const AFFILIATIONS = [
  { name: 'GGV (Central University), Bilaspur', sub: 'B.Tech CSE Student (2023–27)' },
  { name: 'NIT Jamshedpur', sub: '2-Mo Summer Intern Only (2026)' },
  { name: 'TalkSphere', sub: 'Real-Time + RAG' },
  { name: 'Glam-Beauty', sub: '3-Repo E-Commerce' },
];

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STACK_CARDS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const handleNextCard = () => {
    setActiveIndex((prev) => (prev + 1) % STACK_CARDS.length);
  };

  return (
    <section id="about" className="py-12 sm:py-16 relative">
      {/* Top Section Index */}
      <div className="flex items-center justify-between border-b border-[#D4D2CA] pb-3 mb-10 sm:mb-14 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5852]">
        <span>01 // ABOUT &amp; PROFILE</span>
        <span>GGV CENTRAL UNIVERSITY • BILASPUR (C.G.)</span>
      </div>

      {/* Two-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* LEFT COLUMN: Two-Tone Editorial Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-7 text-left"
        >
          {/* Large Two-Tone Editorial Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-[1.22] tracking-[-0.025em] text-[#78756E]">
            <span className="text-[#111111]">Hi, I&apos;m Raju — </span>
            <span>a Full-Stack &amp; Frontend Engineer </span>
            <span className="text-[#111111]">
              who builds real-time platforms, multi-repo commerce engines, and cryptographic web interfaces{' '}
            </span>
            <span>that actually run in production. </span>
            <span className="text-[#111111]">
              Three flagship systems, a NIT Jamshedpur internship, and 23/23 verified test suites later,{' '}
            </span>
            <span>I turn complex architecture into </span>
            <span className="text-[#111111]">software that works far beyond localhost.</span>
          </h2>

          {/* Concise Authentic Paragraphs */}
          <div className="space-y-4 text-sm sm:text-[15px] text-[#5A5852] leading-relaxed max-w-2xl">
            <p>
              I am pursuing a{' '}
              <strong className="text-[#111111] font-semibold">
                B.Tech in Computer Science &amp; Engineering at Guru Ghasidas Vishwavidyalaya (GGV, Central University, NAAC A++ Grade), Bilaspur (C.G.)
              </strong>{' '}
              (Oct 2023 – May 2027, CGPA: 7.65/10 up to Semester V). My focus is building end-to-end systems with measurable reliability, clean APIs, and crisp frontend execution.
            </p>
            <p>
              In full-stack production, I engineered{' '}
              <strong className="text-[#111111] font-semibold">TalkSphere</strong> (React 19, Express 5, Socket.io, WebRTC + LiveKit O(N) SFU calling, QR device linking, and BullMQ 768-dim Document RAG) and{' '}
              <strong className="text-[#111111] font-semibold">Glam-Beauty</strong> (a decoupled 3-repo storefront, Recharts admin console, Razorpay HMAC-SHA256 verification, and PDFKit A4 GST invoicing).
            </p>
            <p>
              As a visiting undergraduate from GGV Bilaspur, I completed a{' '}
              <strong className="text-[#111111] font-semibold">
                2-month Summer Research Internship at NIT Jamshedpur
              </strong>{' '}
              (01 June – 31 July 2026 under Dr. Dinesh Kumar, Dept. of CSE), building the React 19 + Tailwind v4 frontend and browser Web Crypto / BLS12-381 WASM decryption workflows for a Hyperledger Fabric healthcare access control project.
            </p>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Tilted Stacked Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <div
            className="w-full max-w-[21rem] sm:max-w-[23rem]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Card Deck Stack Container */}
            <div
              onClick={handleNextCard}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNextCard();
                }
              }}
              aria-label="Cycle engineering highlight card"
              className="relative h-[18.5rem] sm:h-[20rem] w-full cursor-pointer select-none focus:outline-none"
            >
              {STACK_CARDS.map((card, idx) => {
                const offset =
                  (idx - activeIndex + STACK_CARDS.length) % STACK_CARDS.length;
                const isFront = offset === 0;
                const rotation = isFront
                  ? card.restRotate * 0.45
                  : card.restRotate + offset * 0.7;

                return (
                  <motion.div
                    key={card.id}
                    style={{
                      zIndex: STACK_CARDS.length - offset,
                    }}
                    animate={{
                      rotate: rotation,
                      y: offset * 10,
                      x: offset * 4,
                      scale: 1 - offset * 0.045,
                      opacity: offset > 3 ? 0 : 1 - offset * 0.08,
                    }}
                    whileHover={isFront ? { y: -4, rotate: 0 } : {}}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 22,
                    }}
                    className={`absolute inset-0 p-6 sm:p-7 border border-[#111111] rounded-none flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(17,17,17,0.12)] ${
                      isFront ? 'bg-[#FFFFFF]' : 'bg-[#F7F6F2]'
                    }`}
                  >
                    {/* Card Top Tag & Index */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${card.accentBg}`}
                      >
                        {card.icon}
                        <span>{card.tag}</span>
                      </span>
                      <span className="font-mono text-xs font-bold text-[#5A5852]">
                        0{idx + 1}/0{STACK_CARDS.length}
                      </span>
                    </div>

                    {/* Hero Metric & Title */}
                    <div className="my-auto py-3 text-left">
                      <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111111] leading-none mb-3">
                        {card.metric}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#111111] leading-snug">
                        {card.title}
                      </h3>
                    </div>

                    {/* Footer Detail + Click Prompt */}
                    <div className="pt-3 border-t border-[#D4D2CA] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#5A5852] truncate">
                        {card.detail}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-[#111111] flex-shrink-0">
                        <span>Next</span>
                        <ArrowRight size={11} />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Stack Controls / Dot Indicators */}
            <div className="mt-7 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {STACK_CARDS.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show card ${idx + 1}: ${c.title}`}
                    className={`h-1.5 transition-all cursor-pointer ${
                      activeIndex === idx
                        ? 'w-7 bg-[#111111]'
                        : 'w-2.5 bg-[#D4D2CA] hover:bg-[#5A5852]'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#5A5852]">
                {isPaused ? 'Paused • Click card' : 'Auto-cycling • Click to flip'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM HAIRLINE 5-COLUMN METRICS & AFFILIATION STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16 sm:mt-20"
      >
        {/* 5-Column Hairline Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-b border-l border-[#D4D2CA] bg-[#F7F6F2]">
          {METRICS_STRIP.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-6 border-r border-b lg:border-b-0 border-[#D4D2CA] text-left hover:bg-[#FFFFFF] transition-colors ${
                idx === METRICS_STRIP.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                {item.value}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5852] mt-1.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Monochrome Editorial Affiliation Badges */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5852]">
            INSTITUTIONS &amp; ECOSYSTEMS
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            {AFFILIATIONS.map((aff) => (
              <div
                key={aff.name}
                className="px-3.5 py-2 bg-[#F7F6F2] border border-[#D4D2CA] hover:border-[#111111] transition-colors flex items-center gap-2.5"
              >
                <span className="w-1.5 h-1.5 bg-[#111111]" />
                <span className="text-xs font-bold text-[#111111]">{aff.name}</span>
                <span className="font-mono text-[10px] text-[#5A5852] hidden sm:inline">
                  / {aff.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
