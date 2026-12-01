import { useState, useEffect, useRef } from 'react';
import {
  Code,
  Layout,
  Database,
  Wrench,
  Sparkles,
  Search,
  Grid,
  BarChart2,
  Award,
  CheckCircle,
  GraduationCap,
  Eye,
  ShieldCheck,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  FileText,
  Image,
  X,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import nitCertImg from '../assets/nit-internship-certificate.jpg';
import { SectionHeader, SectionReveal, SpotlightCard } from './MotionPrimitives';

const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend & UI Systems',
    icon: <Layout className="text-indigo-600 dark:text-cyan-400" size={20} />,
    color: 'from-indigo-500 via-sky-500 to-cyan-400',
    skills: [
      { name: 'React (v18 & v19)', level: 95, usedIn: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Tailwind CSS (v3 & v4)', level: 95, usedIn: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Vite (v5–v8)', level: 92, usedIn: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Framer Motion', level: 90, usedIn: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'React Router v7 & Hook Form', level: 89, usedIn: ['Glam-Beauty', 'NITJSR'] },
      { name: 'Recharts & WaveSurfer.js', level: 86, usedIn: ['Glam-Beauty', 'TalkSphere'] },
    ],
  },
  {
    id: 'realtime_ai',
    title: 'Real-Time, WebRTC & AI RAG',
    icon: <Code className="text-cyan-600 dark:text-cyan-400" size={20} />,
    color: 'from-cyan-500 to-emerald-400',
    skills: [
      { name: 'Socket.io 4.8 & Redis Pub/Sub', level: 91, usedIn: ['TalkSphere'] },
      { name: 'WebRTC P2P & Coturn TURN', level: 87, usedIn: ['TalkSphere'] },
      { name: 'LiveKit SFU (O(N) Rooms)', level: 85, usedIn: ['TalkSphere'] },
      { name: 'Google Gemini AI & Groq SSE', level: 89, usedIn: ['TalkSphere'] },
      { name: 'Document RAG (BullMQ + Vectors)', level: 88, usedIn: ['TalkSphere'] },
      { name: 'QR Auth (html5-qrcode)', level: 86, usedIn: ['TalkSphere'] },
    ],
  },
  {
    id: 'backend_db',
    title: 'Backend, DB & Payments',
    icon: <Database className="text-emerald-600 dark:text-emerald-400" size={20} />,
    color: 'from-emerald-500 to-teal-400',
    skills: [
      { name: 'Node.js & Express 5', level: 92, usedIn: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'MongoDB & Mongoose 9', level: 90, usedIn: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Redis 7 (ioredis) & BullMQ', level: 86, usedIn: ['TalkSphere'] },
      { name: 'Razorpay SDK (HMAC-SHA256)', level: 88, usedIn: ['Glam-Beauty'] },
      { name: 'PDFKit A4 GST Invoicing', level: 85, usedIn: ['Glam-Beauty'] },
      { name: 'JWT, bcryptjs & Google OAuth', level: 91, usedIn: ['TalkSphere', 'Glam-Beauty'] },
    ],
  },
  {
    id: 'crypto_qa',
    title: 'Blockchain Crypto, Cloud & QA',
    icon: <Lock className="text-violet-600 dark:text-violet-400" size={20} />,
    color: 'from-violet-500 to-indigo-500',
    skills: [
      { name: 'Hyperledger Fabric REST UI', level: 88, usedIn: ['NITJSR'] },
      { name: 'BLS12-381 mcl-wasm (BGW05)', level: 86, usedIn: ['NITJSR'] },
      { name: 'Web Crypto API (RSA/AES-GCM)', level: 88, usedIn: ['NITJSR'] },
      { name: 'IPFS Client & Cloudinary CDN', level: 87, usedIn: ['NITJSR', 'TalkSphere', 'Glam-Beauty'] },
      { name: 'Vitest & React Testing Library', level: 88, usedIn: ['NITJSR'] },
      { name: 'Docker, Nginx & Vercel/Render', level: 85, usedIn: ['TalkSphere', 'Glam-Beauty'] },
    ],
  },
];

const CERTIFICATIONS = [
  {
    id: 'nit-internship',
    title: 'NIT Jamshedpur Summer Research Internship',
    provider: 'National Institute of Technology Jamshedpur (Dept. of CSE)',
    status: 'Verified • 2 Months',
    isFeatured: true,
    icon: <GraduationCap className="text-indigo-500" size={20} />,
    statusBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description:
      "Served 2 months (01 Jun – 31 Jul 2026) as Frontend Engineer under Dr. Dinesh Kumar on 'Blockchain-based Access Control for Healthcare Applications'. Engineered the React 19 + Tailwind v4 SPA, 5 role portals, Web Crypto + BLS12-381 mcl-wasm decryption, and 23/23 passing Vitest tests.",
    hasImage: true,
  },
  {
    id: 'talksphere-realtime',
    title: 'Real-Time Media, SFU & Document RAG Architecture',
    provider: 'TalkSphere Systems Engineering',
    status: 'Audited & Live',
    icon: <CheckCircle className="text-cyan-500" size={20} />,
    statusBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
    description:
      'Implemented multi-replica Socket.io with Redis Pub/Sub, WebRTC P2P + Coturn HMAC TURN, LiveKit SFU group calls, and async BullMQ 768-dim Gemini Document RAG audited up to 2,000 VUs.',
  },
  {
    id: 'glambeauty-commerce',
    title: 'Multi-Repo E-Commerce, Payments & GST Invoicing',
    provider: 'Glam-Beauty 3-Repo Ecosystem',
    status: 'Audited & Live',
    icon: <Award className="text-indigo-500" size={20} />,
    statusBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25',
    description:
      'Engineered decoupled Storefront (React 19) & Admin Console (React 18 + Recharts) with Cross-App SSO, Razorpay HMAC-SHA256 verification, 6-stage order logs, and PDFKit A4 GST invoices.',
  },
  {
    id: 'client-crypto-qa',
    title: 'Client-Side Cryptography & Automated Frontend QA',
    provider: 'Web Crypto + BLS12-381 + Vitest',
    status: '23/23 Tests Pass',
    icon: <Wrench className="text-violet-500" size={20} />,
    statusBg: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25',
    description:
      'Verified RSA-OAEP 2048-bit keygen, SHA-256 UID fingerprinting, AES-256-GCM decryption, and role-gated dashboard flows across 7 Vitest + React Testing Library suites (0 failed, 0 skipped).',
  },
];

const CATEGORIES = [
  'All',
  'Frontend & UI Systems',
  'Real-Time, WebRTC & AI RAG',
  'Backend, DB & Payments',
  'Blockchain Crypto, Cloud & QA',
];

const Skills = () => {
  const [animateBars, setAnimateBars] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [skillSearch, setSkillSearch] = useState('');
  const [viewMode, setViewMode] = useState('compact');
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [activeCertTab, setActiveCertTab] = useState('certificate');
  const [isCertZoomed, setIsCertZoomed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimateBars(true);
      },
      { threshold: 0.1 }
    );
    const node = sectionRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  const filteredGroups = SKILL_GROUPS.filter((group) => {
    if (activeCategory !== 'All' && group.title !== activeCategory) return false;
    return true;
  })
    .map((group) => {
      if (!skillSearch.trim()) return group;
      const q = skillSearch.toLowerCase();
      return {
        ...group,
        skills: group.skills.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.usedIn.some((p) => p.toLowerCase().includes(q))
        ),
      };
    })
    .filter((group) => group.skills.length > 0);

  return (
    <section id="skills" ref={sectionRef} className="py-12 relative">
      <SectionHeader
        badge="Technical Skillset Matrix"
        icon={<Sparkles size={14} />}
        title="Skills & Technologies Applied"
        subtitle="Production-verified technologies across TalkSphere, Glam-Beauty, and the NIT Jamshedpur Healthcare Blockchain frontend."
      />

      {/* Interactive Control Bar */}
      <SectionReveal className="flex flex-col xl:flex-row gap-3 justify-between items-stretch xl:items-center mb-8">
        {/* Category Filter Pills with Framer Motion layoutId */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 bg-slate-100/90 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200/70 dark:border-slate-800/80">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-indigo-700 dark:text-cyan-300 font-bold'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/70 dark:border-cyan-500/30"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* View Switcher & Search */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100/90 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200/70 dark:border-slate-800/80">
            {[
              { id: 'compact', label: 'Compact', icon: <Grid size={15} /> },
              { id: 'detailed', label: 'Detailed', icon: <BarChart2 size={15} /> },
            ].map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setViewMode(mode.id)}
                  className={`relative px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    active
                      ? 'text-indigo-700 dark:text-cyan-300'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillViewModePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-slate-800 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{mode.icon}</span>
                  <span className="relative z-10 hidden sm:inline">{mode.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64 flex-shrink-0">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search React, RAG, Fabric, Vitest..."
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-800 dark:text-slate-100 text-xs transition-all shadow-sm"
            />
          </div>
        </div>
      </SectionReveal>

      {/* Skill Groups Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredGroups.length > 0 ? (
            filteredGroups.map((group, gIdx) => (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: gIdx * 0.05 }}
              >
                <SpotlightCard className="glass p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-lg dark:shadow-2xl h-full group hover:border-cyan-500/40">
                  <div className="flex items-center space-x-3 mb-4 border-b border-slate-200/60 dark:border-slate-800/70 pb-3">
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200/80 dark:border-slate-800">
                      {group.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>

                  {viewMode === 'compact' ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {group.skills.map((skill, sIdx) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25, delay: sIdx * 0.03 }}
                          whileHover={{ y: -2, scale: 1.03 }}
                          className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs hover:border-cyan-500/50 transition-colors"
                        >
                          <span className="font-bold text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono font-semibold text-indigo-600 dark:text-cyan-300 px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-cyan-950/60 border border-indigo-200/40 dark:border-cyan-500/25">
                            {skill.level}%
                          </span>
                          {skill.usedIn.length > 0 && (
                            <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">
                              • {skill.usedIn[0]}
                            </span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4 pt-1">
                      {group.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-medium">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-slate-900 dark:text-slate-100 font-bold">
                                {skill.name}
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {skill.usedIn.map((proj) => (
                                  <span
                                    key={proj}
                                    className="px-1.5 py-0.5 text-[9px] font-bold bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-cyan-300 rounded border border-indigo-200/60 dark:border-cyan-500/25"
                                  >
                                    {proj}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <span className="text-indigo-600 dark:text-cyan-300 font-bold font-mono text-[11px] flex-shrink-0">
                              {skill.level}%
                            </span>
                          </div>

                          <div className="w-full h-2 bg-slate-200/90 dark:bg-slate-800/90 rounded-full overflow-hidden p-0.5 shadow-inner">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: animateBars ? `${skill.level}%` : 0 }}
                              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                              className={`h-full bg-gradient-to-r ${group.color} rounded-full`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 text-center py-10 glass border border-slate-200 dark:border-slate-800 rounded-3xl">
              <p className="text-slate-600 dark:text-slate-400 font-medium text-xs sm:text-sm">
                No skills found matching &ldquo;{skillSearch}&rdquo;
              </p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Certifications & Verified Credentials */}
      <div id="certificates" className="mt-20 pt-12 border-t border-slate-200/60 dark:border-slate-800/60">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Certifications &amp; Verified Credentials
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Official NIT Jamshedpur internship certification and source-audited system engineering milestones.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert, idx) => (
            <SectionReveal key={cert.id} delay={idx * 0.06}>
              <SpotlightCard
                glowColor={
                  cert.isFeatured ? 'rgba(16, 185, 129, 0.16)' : 'rgba(99, 102, 241, 0.14)'
                }
                className={`glass p-6 rounded-3xl border h-full group ${
                  cert.isFeatured
                    ? 'border-emerald-500/40 dark:border-emerald-500/40 bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 shadow-emerald-500/10'
                    : 'border-slate-200/60 dark:border-slate-800/70'
                } shadow-lg`}
              >
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="text-left">
                      <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                        {cert.provider}
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${cert.statusBg} flex-shrink-0`}
                    >
                      {cert.icon}
                      <span>{cert.status}</span>
                    </div>
                  </div>

                  {cert.isFeatured && (
                    <div className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      <ShieldCheck size={14} />
                      <span>Frontend Engineer • Ref: NITJSR/CSE/BS/34/2026</span>
                    </div>
                  )}

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed text-left">
                    {cert.description}
                  </p>
                </div>

                {cert.hasImage && (
                  <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      Signed 08/08/2026 • Dr. Dinesh Kumar
                    </span>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setIsCertZoomed(false);
                          setActiveCertTab('details');
                          setIsCertModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
                      >
                        <FileText size={14} />
                        Details
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setIsCertZoomed(false);
                          setActiveCertTab('certificate');
                          setIsCertModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 cursor-pointer"
                      >
                        <Eye size={14} />
                        View Certificate
                      </motion.button>
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Animated Certificate Viewer Modal */}
      <AnimatePresence>
        {isCertModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            <div
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
              onClick={() => setIsCertModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-white dark:bg-[#0b1120] max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-cyan-500/25 z-10 flex flex-col max-h-[94vh]"
            >
              <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/90 dark:bg-[#070b14]/90 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                      Summer Internship Certificate
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      NIT Jamshedpur • Dept. of Computer Science &amp; Engineering
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/50 dark:border-slate-700/50">
                    <button
                      onClick={() => {
                        setIsCertZoomed(false);
                        setActiveCertTab('certificate');
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeCertTab === 'certificate'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-cyan-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Image size={15} />
                      <span>Certificate</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsCertZoomed(false);
                        setActiveCertTab('details');
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeCertTab === 'details'
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-cyan-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <FileText size={15} />
                      <span>Details</span>
                    </button>
                  </div>

                  {activeCertTab === 'certificate' && (
                    <button
                      onClick={() => setIsCertZoomed(!isCertZoomed)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isCertZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                      <span className="hidden sm:inline">
                        {isCertZoomed ? 'Fit' : 'Zoom'}
                      </span>
                    </button>
                  )}

                  <button
                    onClick={() => setIsCertModalOpen(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {activeCertTab === 'certificate' ? (
                <div className="p-3 sm:p-5 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-slate-950/10 dark:bg-slate-950/60 min-h-[55vh]">
                  <div
                    className={`relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white transition-all duration-300 cursor-pointer flex items-center justify-center p-2 ${
                      isCertZoomed ? 'w-full max-w-4xl' : 'max-w-full'
                    }`}
                    onClick={() => setIsCertZoomed(!isCertZoomed)}
                  >
                    <img
                      src={nitCertImg}
                      alt="NIT Jamshedpur Internship Certificate - Raju Kumar"
                      className={`bg-white transition-all duration-300 object-contain rounded-xl ${
                        isCertZoomed
                          ? 'w-full h-auto max-h-none my-2 cursor-zoom-out'
                          : 'max-h-[68vh] sm:max-h-[73vh] w-auto h-auto mx-auto cursor-zoom-in shadow-sm'
                      }`}
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-slate-950/5 dark:bg-slate-950/40">
                  <div className="w-full max-w-3xl p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-lg text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-slate-100 dark:border-slate-700/70 pb-3">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <ShieldCheck size={20} className="text-emerald-500" />
                        Verified Official Internship Credentials
                      </h4>
                      <span className="text-xs font-mono font-semibold px-3 py-1 rounded-md bg-indigo-50 dark:bg-cyan-950/70 text-indigo-700 dark:text-cyan-300 border border-indigo-200/60 dark:border-cyan-500/30">
                        Ref No: NITJSR/CSE/BS/34/2026
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300">
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-xs uppercase tracking-wider font-semibold">
                          Candidate Name
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold text-base">
                          Raju Kumar (B.Tech CSE, GGV Bilaspur)
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-xs uppercase tracking-wider font-semibold">
                          Issuing Institute
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold text-base">
                          NIT Jamshedpur (Dept. of CSE)
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-xs uppercase tracking-wider font-semibold">
                          Internship Supervisor
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold">
                          Dr. Dinesh Kumar (Assistant Professor, CSE)
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-xs uppercase tracking-wider font-semibold">
                          Duration &amp; Issue Date
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold">
                          01 June 2026 – 31 July 2026 (Issued 08/08/2026)
                        </strong>
                      </div>
                      <div className="sm:col-span-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
                        <span className="text-slate-400 dark:text-slate-500 block text-xs uppercase tracking-wider font-semibold">
                          Research Project Topic
                        </span>
                        <p className="text-slate-800 dark:text-slate-200 font-semibold mt-1 text-base">
                          &ldquo;Blockchain-based Access Control for Healthcare Applications&rdquo;
                        </p>
                      </div>
                      <div className="sm:col-span-2 p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-2 text-xs sm:text-sm">
                        <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                        <span>
                          Role: Frontend Engineer — Engineered React 19 + Tailwind v4 SPA, 5 role dashboards, Web Crypto + BLS12-381 mcl-wasm decryption sandbox, and 23/23 passing Vitest tests.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3 sm:p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-[#070b14]/90">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  National Institute of Technology Jamshedpur • 2-Month Summer Internship
                </span>
                <button
                  onClick={() => setIsCertModalOpen(false)}
                  className="px-5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close Viewer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Skills;
