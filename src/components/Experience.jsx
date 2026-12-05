import { useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  FileText,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import nitCertImg from '../assets/nit-internship-certificate.jpg';

const EXPERIENCES = [
  {
    id: 'nit-jamshedpur',
    index: '01',
    role: 'Summer Research Intern (Frontend Engineer)',
    company: 'National Institute of Technology (NIT) Jamshedpur',
    subMeta: '01 Jun – 31 Jul 2026 (2 Months) • Visiting Intern from GGV Bilaspur • Under Dr. Dinesh Kumar',
    location: 'Summer Internship Only • Dept. of CSE',
    topic: 'Blockchain-Based Access Control for Healthcare Applications',
    bullets: [
      'Engineered React 19 + Tailwind CSS v4 frontend across 5 distinct role workspaces for a blockchain-based healthcare access control system.',
      'Built EnrollmentWizard with Web Crypto RSA-OAEP key generation and downloadable .pem key bundles.',
      'Implemented L0–L3 multi-level security clearance matrix and Upload.jsx with a strict 10 MB client-side validation gate.',
      'Integrated /test-bgw utilizing mcl-wasm for BLS12-381 broadcast encryption decryption and Explorer.jsx for ledger transaction inspection.',
      'Authored and verified 23/23 passing automated unit & integration suites using Vitest and React Testing Library.',
    ],
    technologies: [
      'React 19',
      'Tailwind CSS v4',
      'Vite 8',
      'Web Crypto RSA-OAEP',
      'mcl-wasm (BLS12-381)',
      'Hyperledger Fabric REST',
      'IPFS Client',
      'Vitest (23/23)',
    ],
    hasCertificate: true,
    refNo: 'NITJSR/CSE/BS/34/2026',
  },
  {
    id: 'fullstack-mern',
    index: '02',
    role: 'Full-Stack MERN & Real-Time Engineer',
    company: 'TalkSphere & Glam-Beauty',
    subMeta: '2024 – Present',
    location: 'Remote • Production Deployed',
    bullets: [
      'TalkSphere: Engineered WebRTC P2P (ephemeral HMAC-SHA1 Coturn TURN + pc.restartIce) and LiveKit O(N) SFU video/audio calling alongside real-time Socket.io + Redis Pub/Sub messaging.',
      'TalkSphere AI & Auth: Built an async Redis/BullMQ Document RAG pipeline (768-dim Gemini embeddings + cited SSE responses), WhatsApp-style QR device linking, and audited load resilience up to 2,000 VUs with 0% socket drops.',
      'Glam-Beauty: Architected a 3-repo decoupled commerce ecosystem (beauty-glam React 19 storefront, beauty-admin React 18 console, beauty-back Express 5 + Mongoose 9 API across 13 schemas).',
      'Glam-Beauty Payments & Ops: Integrated Razorpay HMAC-SHA256 payment verification, automated PDFKit A4 GST tax invoice generation (9% CGST + 9% SGST), Recharts executive analytics, and Cloudinary memory-stream uploads.',
    ],
    technologies: [
      'React 19 & 18',
      'Node.js & Express 5',
      'MongoDB & Redis 7',
      'Socket.io & LiveKit SFU',
      'BullMQ Document RAG',
      'Razorpay HMAC-SHA256',
      'PDFKit & Recharts',
      'Cloudinary CDN',
    ],
    liveLinks: [
      { label: 'TalkSphere ↗', url: 'https://talk-sphere-pi.vercel.app/' },
      { label: 'Glam-Beauty ↗', url: 'https://beauty-glam-five.vercel.app' },
    ],
  },
];

const COURSES = [
  'Relational Database Management System (RDBMS)',
  'Parallel Computing',
  'Formal Language & Automata Theory',
  'Software Engineering',
  'Microprocessor & Interfaces',
  'Computer Networks',
  'Operating Systems',
  'Computer Org & Architecture',
  'Data Structures & Algorithms',
  'Discrete Mathematics',
  'System Software',
  'IoT',
];

const Experience = () => {
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isCertZoomed, setIsCertZoomed] = useState(false);

  return (
    <section id="experience" className="py-12 sm:py-16 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5852] block mb-2">
            03 // WORK &amp; RESEARCH EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
            Experience
          </h2>
        </div>
        <p className="font-mono text-xs text-[#5A5852] max-w-sm text-left sm:text-right">
          Research internship deliverables &amp; production engineering roles.
        </p>
      </div>

      {/* Editorial Numbered Rows (01, 02) */}
      <div className="border-t border-b border-[#111111] divide-y divide-[#111111]">
        {EXPERIENCES.map((exp, rowIdx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: rowIdx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="py-8 sm:py-10 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 hover:bg-[#F7F6F2] transition-colors"
          >
            {/* Left Column: Large Monospace Index + Role + Company + Sub-Meta */}
            <div className="lg:col-span-5 text-left space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight leading-none">
                  {exp.index}
                </span>
                <span className="h-[1px] flex-1 bg-[#D4D2CA]" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5852]">
                  {exp.location}
                </span>
              </div>

              <div className="pt-1">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
                  {exp.role}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[#111111] mt-1">
                  {exp.company}
                </p>
                <p className="font-mono text-xs text-[#5A5852] mt-1.5">
                  {exp.subMeta}
                </p>
              </div>

              {exp.topic && (
                <div className="mt-3 p-3.5 bg-[#FFFFFF] border border-[#D4D2CA]">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-1">
                    RESEARCH TOPIC • REF {exp.refNo}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-[#111111]">
                    &ldquo;{exp.topic}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: High-Impact Deliverables + Tech Pills + Action Buttons */}
            <div className="lg:col-span-7 text-left space-y-5">
              <ul className="space-y-3">
                {exp.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-3 text-sm text-[#5A5852] leading-relaxed"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#111111] mt-0.5 flex-shrink-0">
                      —
                    </span>
                    <span className="text-[#111111]/90">{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Compact Rectangular Tech Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-[#FFFFFF] border border-[#D4D2CA] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              {exp.hasCertificate && (
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCertZoomed(false);
                      setIsCertModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href="/Nit_internship-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] text-[#111111] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
                  >
                    <FileText size={14} />
                    <span>Internship Letter PDF</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              )}

              {exp.liveLinks && (
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  {exp.liveLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FFFFFF] text-[#111111] border border-[#111111] font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
                    >
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Education & Coursework Hairline Block */}
      <div className="mt-14 border border-[#D4D2CA] bg-[#F7F6F2] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#D4D2CA] text-left flex flex-col justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A5852] block mb-2">
              EDUCATION // B.TECH CSE (HOME UNIVERSITY)
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
              B.Tech in Computer Science &amp; Engineering
            </h3>
            <p className="text-sm font-semibold text-[#111111] mt-1">
              Guru Ghasidas Vishwavidyalaya (GGV), Bilaspur (C.G.)
            </p>
            <p className="font-mono text-xs text-[#5A5852] mt-1">
              Central University • NAAC A++ Grade • Oct 2023 – May 2027
            </p>
            <div className="mt-3 inline-flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 bg-[#111111] text-[#F4F3EE] font-mono text-[11px] font-bold">
                CGPA: 7.65 / 10 (Sem V)
              </span>
              <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#D4D2CA] font-mono text-[10px] font-semibold text-[#5A5852]">
                Sem IV SGPA: 8.30 • Sem V SGPA: 7.50
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
            Grounded in Computer Networks, Operating Systems, RDBMS, and Software Engineering—applied directly across WebRTC signaling, Redis/BullMQ queues, and cryptographic web portals.
          </p>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 text-left space-y-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A5852] block">
            RELEVANT CS COURSEWORK
          </span>
          <div className="flex flex-wrap gap-2">
            {COURSES.map((course) => (
              <span
                key={course}
                className="px-3 py-1.5 bg-[#FFFFFF] border border-[#D4D2CA] font-mono text-[11px] font-medium text-[#111111]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Certificate Viewer Modal */}
      <AnimatePresence>
        {isCertModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            <div
              className="fixed inset-0 bg-[#111111]/70 backdrop-blur-[2px]"
              onClick={() => setIsCertModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#F4F3EE] max-w-4xl w-full border border-[#111111] shadow-[12px_12px_0px_0px_rgba(17,17,17,0.25)] z-10 flex flex-col max-h-[92vh] overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-[#D4D2CA] bg-[#F7F6F2] flex flex-wrap items-center justify-between gap-3">
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-[#111111]" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                      REF: NITJSR/CSE/BS/34/2026
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-0.5">
                    NIT Jamshedpur — Summer Internship Certificate
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCertZoomed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] border border-[#111111] font-mono text-xs font-bold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                  >
                    {isCertZoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                    <span>{isCertZoomed ? 'Fit' : 'Zoom'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCertModalOpen(false)}
                    className="p-2 border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                    aria-label="Close certificate viewer"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex items-center justify-center bg-[#E8E6DF]">
                <img
                  src={nitCertImg}
                  alt="NIT Jamshedpur Summer Internship Certificate - Raju Kumar"
                  onClick={() => setIsCertZoomed((prev) => !prev)}
                  className={`bg-[#FFFFFF] border border-[#111111] object-contain transition-all duration-300 ${
                    isCertZoomed
                      ? 'w-full h-auto cursor-zoom-out'
                      : 'max-h-[68vh] w-auto cursor-zoom-in'
                  }`}
                />
              </div>

              <div className="px-5 py-3 border-t border-[#D4D2CA] bg-[#F7F6F2] flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#5A5852]">
                  01 June 2026 – 31 July 2026 • Supervisor: Dr. Dinesh Kumar
                </span>
                <a
                  href="/Nit_internship-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 bg-[#111111] text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors"
                >
                  Download PDF ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
