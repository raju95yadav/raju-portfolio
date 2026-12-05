import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    index: '01',
    id: 'languages',
    title: 'Languages',
    summary: 'JavaScript ES6+ • SQL • C • Java • HTML5/CSS3',
    skills: [
      { name: 'JavaScript ES6+', level: 95, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'HTML5 / CSS3', level: 95, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'SQL', level: 88, projects: ['RDBMS', 'GGV Sem V'] },
      { name: 'Java', level: 88, projects: ['DSA', 'OOP'] },
      { name: 'C', level: 85, projects: ['Core CS', 'DSA'] },
    ],
  },
  {
    index: '02',
    id: 'frontend',
    title: 'Frontend & UI',
    summary: 'React 19/18 • Tailwind CSS v4/v3 • Vite 8 • Framer Motion • Router v7 • Recharts • WaveSurfer.js',
    skills: [
      { name: 'React 19 / 18', level: 95, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Tailwind CSS v4 / v3', level: 95, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Vite 8', level: 92, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'React Router v7', level: 90, projects: ['Glam-Beauty', 'NITJSR'] },
      { name: 'Framer Motion', level: 88, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Recharts', level: 85, projects: ['Glam-Beauty', 'NITJSR'] },
      { name: 'WaveSurfer.js', level: 82, projects: ['TalkSphere'] },
    ],
  },
  {
    index: '03',
    id: 'realtime-ai',
    title: 'Real-Time, WebRTC & AI',
    summary: 'Socket.io 4.8 • WebRTC P2P + Coturn TURN • LiveKit SFU • Gemini + Groq SSE • BullMQ Document RAG',
    skills: [
      { name: 'Socket.io 4.8', level: 92, projects: ['TalkSphere'] },
      { name: 'Google Gemini + Groq SSE', level: 90, projects: ['TalkSphere'] },
      { name: 'WebRTC P2P + Coturn TURN', level: 88, projects: ['TalkSphere'] },
      { name: 'BullMQ Document RAG', level: 88, projects: ['TalkSphere'] },
      { name: 'LiveKit SFU', level: 86, projects: ['TalkSphere'] },
    ],
  },
  {
    index: '04',
    id: 'backend-apis',
    title: 'Backend & APIs',
    summary: 'Node.js • Express 5 • REST APIs • SSE Streaming • Multer • PDFKit',
    skills: [
      { name: 'REST APIs', level: 94, projects: ['TalkSphere', 'Glam-Beauty', 'NITJSR'] },
      { name: 'Node.js', level: 92, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Express 5', level: 92, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'SSE Streaming', level: 88, projects: ['TalkSphere'] },
      { name: 'Multer', level: 88, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'PDFKit', level: 85, projects: ['Glam-Beauty'] },
    ],
  },
  {
    index: '05',
    id: 'databases',
    title: 'Databases & Caching',
    summary: 'MongoDB • Mongoose 9 • Redis 7 / ioredis • Atlas Vector Search • TTL & Compound Indexes',
    skills: [
      { name: 'MongoDB', level: 92, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Mongoose 9', level: 90, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'TTL & Compound Indexes', level: 90, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Redis 7 / ioredis', level: 88, projects: ['TalkSphere'] },
      { name: 'Atlas Vector Search', level: 84, projects: ['TalkSphere'] },
    ],
  },
  {
    index: '06',
    id: 'blockchain-crypto',
    title: 'Blockchain & Client Crypto',
    summary: 'Hyperledger Fabric REST • mcl-wasm BLS12-381 • Web Crypto API RSA/AES-GCM • IPFS Client',
    skills: [
      { name: 'Web Crypto API RSA / AES-GCM', level: 88, projects: ['NITJSR'] },
      { name: 'Hyperledger Fabric REST', level: 86, projects: ['NITJSR'] },
      { name: 'mcl-wasm BLS12-381', level: 84, projects: ['NITJSR'] },
      { name: 'IPFS Client', level: 82, projects: ['NITJSR'] },
    ],
  },
  {
    index: '07',
    id: 'payments-devops',
    title: 'Payments, Auth & DevOps',
    summary: 'Razorpay HMAC-SHA256 • JWT + bcryptjs OTP • Google OAuth 2.0 • QR Auth • Cloudinary • Docker & Nginx • Vercel/Render',
    skills: [
      { name: 'JWT + bcryptjs OTP', level: 92, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Vercel / Render', level: 92, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Razorpay HMAC-SHA256', level: 90, projects: ['Glam-Beauty'] },
      { name: 'Cloudinary', level: 90, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'Google OAuth 2.0', level: 88, projects: ['TalkSphere', 'Glam-Beauty'] },
      { name: 'QR Auth', level: 88, projects: ['TalkSphere'] },
      { name: 'Docker & Nginx', level: 82, projects: ['TalkSphere'] },
    ],
  },
  {
    index: '08',
    id: 'testing-cs',
    title: 'Testing & Core CS',
    summary: 'Vitest + React Testing Library 23/23 • DSA • OS • Computer Networks • RDBMS • OOP',
    skills: [
      { name: 'OOP', level: 92, projects: ['Core CS'] },
      { name: 'Vitest + RTL (23/23)', level: 90, projects: ['NITJSR'] },
      { name: 'RDBMS', level: 90, projects: ['Glam-Beauty', 'GGV Sem V'] },
      { name: 'DSA', level: 88, projects: ['Core CS'] },
      { name: 'Computer Networks', level: 88, projects: ['TalkSphere', 'Core CS'] },
      { name: 'Operating Systems', level: 86, projects: ['Core CS'] },
    ],
  },
];

const Skills = () => {
  const [expandedIds, setExpandedIds] = useState(['languages', 'frontend']);

  const allExpanded = expandedIds.length === SKILL_CATEGORIES.length;

  const toggleRow = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(SKILL_CATEGORIES.map((cat) => cat.id));
    }
  };

  return (
    <section
      id="skills"
      className="w-full bg-[#0A0A0A] text-[#F4F3EE] py-20 sm:py-24 border-t border-b border-[#262626]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div className="text-left">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8882] block mb-2">
              05 // TECHNICAL ARSENAL &amp; PROFICIENCY
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F3EE]">
              Skills &amp; Tech Stack
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-[11px] text-[#8A8882] hidden md:inline">
              CLICK ANY ROW TO INSPECT PROFICIENCY
            </span>
            <button
              type="button"
              onClick={handleToggleAll}
              className="px-4 py-2 border border-[#262626] hover:border-[#F4F3EE] bg-[#121212] text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {allExpanded ? 'Collapse All' : 'Expand All 08'}
            </button>
          </div>
        </div>

        {/* 8 Full-Width Numbered Rows (01-08) */}
        <div className="border-t border-b border-[#262626] divide-y divide-[#262626]">
          {SKILL_CATEGORIES.map((category) => {
            const isExpanded = expandedIds.includes(category.id);

            return (
              <div key={category.id} className="transition-colors">
                {/* Row Header */}
                <button
                  type="button"
                  onClick={() => toggleRow(category.id)}
                  aria-expanded={isExpanded}
                  className="w-full py-5 sm:py-6 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-6 text-left hover:bg-[#111111] transition-colors cursor-pointer group"
                >
                  {/* Left: Index + Category Title */}
                  <div className="lg:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs font-bold text-[#8A8882] group-hover:text-[#F4F3EE] transition-colors">
                      {category.index}
                    </span>
                    <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight text-[#F4F3EE] group-hover:translate-x-1 transition-transform">
                      {category.title}
                    </h3>
                  </div>

                  {/* Middle: Inline Summary Tags */}
                  <div className="lg:col-span-6 text-left">
                    <p className="font-mono text-xs text-[#8A8882] group-hover:text-[#C8C6BE] transition-colors leading-relaxed">
                      {category.summary}
                    </p>
                  </div>

                  {/* Right: Expand/Collapse Indicator */}
                  <div className="lg:col-span-1 flex justify-start lg:justify-end">
                    <span
                      className={`w-8 h-8 flex items-center justify-center border transition-colors ${
                        isExpanded
                          ? 'border-[#F4F3EE] bg-[#F4F3EE] text-[#0A0A0A]'
                          : 'border-[#262626] text-[#8A8882] group-hover:border-[#F4F3EE] group-hover:text-[#F4F3EE]'
                      }`}
                    >
                      {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </div>
                </button>

                {/* Expandable Proficiency & Project Mapping Breakdown */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden bg-[#0F0F0F] border-t border-[#262626]"
                    >
                      <div className="py-6 px-3 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                        {category.skills.map((skill, sIdx) => (
                          <div key={skill.name} className="space-y-2 text-left">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-semibold text-[#F4F3EE]">
                                {skill.name}
                              </span>
                              <span className="font-mono text-xs font-bold text-[#F4F3EE] tabular-nums">
                                {skill.level}%
                              </span>
                            </div>

                            {/* Minimal Horizontal Proficiency Bar */}
                            <div className="w-full h-[3px] bg-[#262626] overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{
                                  duration: 0.7,
                                  delay: sIdx * 0.04,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="h-full bg-[#F4F3EE]"
                              />
                            </div>

                            {/* Project Usage Micro-Tags */}
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {skill.projects.map((proj) => (
                                <span
                                  key={proj}
                                  className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#161616] border border-[#262626] text-[#8A8882]"
                                >
                                  [{proj}]
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
