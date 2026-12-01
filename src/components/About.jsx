import { useRef } from 'react';
import {
  Award,
  Code2,
  GraduationCap,
  Flame,
  Cpu,
  ShieldCheck,
  Zap,
  Globe,
  Code,
  Lock,
  Sparkles,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CountUpValue,
  SectionHeader,
  SectionReveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

const About = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const stats = [
    {
      icon: <Award className="text-indigo-500" size={22} />,
      value: <CountUpValue target={3} suffix=" Flagship" />,
      label: 'Systems & Research',
    },
    {
      icon: <Code2 className="text-cyan-500" size={22} />,
      value: <CountUpValue target={25} suffix="+" />,
      label: 'Verified Tech Stack',
    },
    {
      icon: <Cpu className="text-emerald-500" size={22} />,
      value: <CountUpValue target={23} suffix="/23" />,
      label: 'Vitest QA Passed',
    },
  ];

  const focusTraits = [
    {
      icon: <Flame size={20} strokeWidth={2.3} />,
      title: 'Real-Time Media & Document RAG',
      description:
        'Socket.io clusters with Redis Pub/Sub, WebRTC P2P + Coturn TURN, LiveKit O(N) SFU, and async BullMQ 768-dim vector RAG.',
      tone: 'indigo',
    },
    {
      icon: <Lock size={20} strokeWidth={2.3} />,
      title: 'Blockchain & Client-Side Crypto',
      description:
        'Hyperledger Fabric REST UI, IPFS storage, Web Crypto RSA-OAEP/AES-GCM, and in-browser BLS12-381 pairing via mcl-wasm.',
      tone: 'emerald',
    },
    {
      icon: <ShieldCheck size={20} strokeWidth={2.3} />,
      title: 'Multi-App RBAC & Payments',
      description:
        'Decoupled Storefront & Admin SPAs, Email OTP & Google OAuth, Cross-App SSO, Razorpay HMAC-SHA256, and PDFKit GST invoicing.',
      tone: 'cyan',
    },
    {
      icon: <Sparkles size={20} strokeWidth={2.3} />,
      title: 'Testing & Production Scale',
      description:
        'Automated Vitest + React Testing Library suites (23/23 passing) and 7-scenario load testing audited up to 2,000 VUs.',
      tone: 'violet',
    },
  ];

  const toneStyles = {
    indigo: 'bg-indigo-50/80 dark:bg-indigo-950/25 border-indigo-200/60 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400',
    emerald: 'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-200/60 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    cyan: 'bg-cyan-50/80 dark:bg-cyan-950/25 border-cyan-200/60 dark:border-cyan-900/40 text-cyan-600 dark:text-cyan-400',
    violet: 'bg-violet-50/80 dark:bg-violet-950/25 border-violet-200/60 dark:border-violet-900/40 text-violet-600 dark:text-violet-400',
  };

  const milestones = [
    {
      year: 'Late 2026',
      title: 'TalkSphere v2 — LiveKit SFU, QR Auth & Document RAG',
      description:
        'Upgraded TalkSphere with LiveKit SFU group calls, HMAC-SHA1 Coturn TURN, WhatsApp-style QR device linking, BullMQ 768-dim Gemini Document RAG with cited sources, and 2,000-VU load benchmarking.',
      icon: <Zap size={18} className="text-cyan-500" />,
      bgIcon: 'bg-cyan-500/10',
    },
    {
      year: 'Jun–Jul 2026',
      title: 'NIT Jamshedpur Internship — Blockchain Healthcare UI',
      description:
        'Worked 2 months as Frontend Engineer under Dr. Dinesh Kumar (CSE, NIT Jamshedpur). Built the React 19 + Tailwind v4 interface, 5 role dashboards, L0–L3 consent matrix, IPFS upload gate, Block Explorer, and BLS12-381 mcl-wasm decryption sandbox (23/23 Vitest tests).',
      icon: <ShieldCheck size={18} className="text-emerald-500" />,
      bgIcon: 'bg-emerald-500/10',
    },
    {
      year: '2025 – 2026',
      title: 'Glam-Beauty — 3-Repo Cosmetics E-Commerce Ecosystem',
      description:
        'Engineered decoupled Customer Storefront (React 19), Admin Console (React 18 + Recharts), and Express 5 API with Email OTP/Google OAuth, Razorpay HMAC-SHA256 verification, 6-stage tracking, Cloudinary streaming, and PDFKit GST invoices.',
      icon: <Globe size={18} className="text-indigo-500" />,
      bgIcon: 'bg-indigo-500/10',
    },
    {
      year: '2023 – 2024',
      title: 'Core CS & Full-Stack MERN Foundations',
      description:
        'Initiated B.Tech in CSE at Guru Ghasidas Vishwavidyalaya, mastering JavaScript ES6+, DSA, Operating Systems, RDBMS schema design, and RESTful MERN architecture.',
      icon: <Code size={18} className="text-violet-500" />,
      bgIcon: 'bg-violet-500/10',
    },
  ];

  return (
    <section id="about" className="py-12 relative">
      <SectionHeader
        badge="Engineer Profile"
        icon={<Sparkles size={14} />}
        title="About Me"
        subtitle="Full-Stack MERN Developer & Frontend Engineer passionate about real-time WebRTC/SFU systems, Document RAG AI, decoupled e-commerce architectures, and client-side blockchain cryptography."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Academic Card + Animated Metrics */}
        <SectionReveal className="lg:col-span-5 space-y-6">
          <SpotlightCard className="glass p-7 sm:p-8 rounded-3xl border border-slate-200/70 dark:border-slate-800/80 shadow-xl space-y-6 group">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
                <GraduationCap size={20} />
              </div>
              <span>Academic & Research Foundation</span>
            </h3>

            <div className="space-y-4 text-left border-l-2 border-indigo-500/35 pl-4 ml-1">
              <div>
                <h4 className="text-base font-bold text-slate-800 dark:text-slate-100">
                  B.Tech in Computer Science & Engineering
                </h4>
                <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                  Guru Ghasidas Vishwavidyalaya, Bilaspur
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Expected Graduation: 2027
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Summer Research Intern (Frontend Engineer)
                </h4>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  NIT Jamshedpur • Dept. of CSE (Jun – Jul 2026)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800/80 text-center shadow-sm hover:border-cyan-500/40"
                >
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl shadow-sm mb-2">
                    {stat.icon}
                  </div>
                  <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-600 dark:text-slate-400 mt-1 leading-tight">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </SectionReveal>

        {/* Right Column: Bio & 4 Focus Cards */}
        <SectionReveal delay={0.1} className="lg:col-span-7 space-y-6 text-left">
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Architecting Scalable Web, Real-Time &amp; Cryptographic UIs
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              I specialize in full-stack MERN engineering and high-security frontend architectures. During my 2-month Summer Internship at{' '}
              <strong className="text-slate-900 dark:text-white">NIT Jamshedpur</strong>, I served as{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">Frontend Engineer</strong> for a decentralized healthcare access control framework combining Hyperledger Fabric, IPFS, Web Crypto, and in-browser BLS12-381 pairing decryption.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Beyond research, I built <strong className="text-indigo-600 dark:text-cyan-300">TalkSphere</strong> (combining Socket.io chat, WebRTC + LiveKit SFU calls, QR linking, and BullMQ Document RAG) and{' '}
              <strong className="text-indigo-600 dark:text-cyan-300">Glam-Beauty</strong> (a decoupled 3-repo luxury cosmetics storefront &amp; Recharts admin suite with Razorpay HMAC-SHA256 verification and PDFKit GST invoicing).
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {focusTraits.map((trait, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className={`flex items-start space-x-3 p-4 rounded-2xl border h-full transition-shadow hover:shadow-md ${toneStyles[trait.tone]}`}
                >
                  <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/70 shadow-sm flex-shrink-0">
                    {trait.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                      {trait.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {trait.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SectionReveal>
      </div>

      {/* Scroll-Driven Journey Timeline */}
      <div className="mt-20 pt-14 border-t border-slate-200/60 dark:border-slate-800/60">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Journey &amp; Engineering Milestones
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Progression from core CS fundamentals to production MERN systems and NIT Jamshedpur research engineering.
          </p>
        </SectionReveal>

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Static Track */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-[1px]" />
          {/* Animated Scroll-Linked Glowing Progress Line */}
          <motion.div
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-400 to-emerald-400 -translate-x-[1px] shadow-[0_0_12px_rgba(6,182,212,0.6)]"
          />

          <div className="space-y-12">
            {milestones.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col md:flex-row items-start relative ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Pulsing Central Node */}
                <motion.div
                  initial={{ scale: 0.6 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="absolute left-6 md:left-1/2 w-9 h-9 rounded-full border-4 border-slate-50 dark:border-[#070b14] flex items-center justify-center -translate-x-1/2 bg-white dark:bg-slate-900 z-10 shadow-md"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                </motion.div>

                {/* Card */}
                <div className="w-full md:w-1/2 pl-14 md:pl-0 md:px-8">
                  <SpotlightCard className="glass p-6 rounded-3xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl group text-left">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-xs font-bold font-mono tracking-wider px-3 py-1 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-cyan-300 rounded-lg border border-indigo-200/60 dark:border-cyan-500/20">
                        {step.year}
                      </span>
                      <div className={`p-2 rounded-xl ${step.bgIcon}`}>{step.icon}</div>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </SpotlightCard>
                </div>

                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
