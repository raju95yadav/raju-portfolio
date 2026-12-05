import { useState, useEffect, useRef } from 'react';
import {
  Code,
  Layout,
  Database,
  Sparkles,
  Search,
  Grid,
  BarChart2,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
    </section>
  );
};

export default Skills;
