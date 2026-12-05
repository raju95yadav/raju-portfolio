import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  FileText,
  GraduationCap,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import nitCertImg from '../assets/nit-internship-certificate.jpg';

const BENCHMARK_ROWS = [
  {
    metric: 'NITJSR',
    title: '2-Month Summer Internship Only (Visiting B.Tech CSE Student from GGV Bilaspur)',
    tag: '01 JUN – 31 JUL 2026',
  },
  {
    metric: '2,000 VU',
    title: 'TalkSphere Audited Concurrent Load Benchmark (0% Socket Drops)',
    tag: '10.56MS P95 LAG',
  },
  {
    metric: '3 Repos',
    title: 'Glam-Beauty Decoupled Storefront, Super Admin & REST API',
    tag: 'HMAC + PDFKIT GST',
  },
  {
    metric: '23 / 23',
    title: 'Vitest + RTL Automated Cryptography & UI QA Suites',
    tag: '7 / 7 SUITES PASS',
  },
];

const VERIFIED_MILESTONES = [
  {
    title: 'TalkSphere Live Deployment',
    meta: 'Vercel + Render • WebRTC/SFU & BullMQ Document RAG',
    url: 'https://talk-sphere-pi.vercel.app/',
    external: true,
  },
  {
    title: 'Glam-Beauty Customer Storefront',
    meta: 'React 19 • Razorpay HMAC-SHA256 & Faceted Filters',
    url: 'https://beauty-glam-five.vercel.app',
    external: true,
  },
  {
    title: 'Glam-Beauty Super Admin Panel',
    meta: 'React 18 • Recharts KPIs & Cross-App SSO',
    url: 'https://beauty-admin-pied.vercel.app',
    external: true,
  },
  {
    title: '23/23 Vitest Automated QA Report',
    meta: 'Real Node webcrypto + Upload & Role Guard Tests',
    badge: 'VERIFIED',
  },
  {
    title: 'B.Tech CSE — GGV Bilaspur (Oct 2023 – May 2027)',
    meta: 'Guru Ghasidas Vishwavidyalaya (Central University, NAAC A++) • CGPA: 7.65/10 (Sem V)',
    badge: 'ACADEMIC',
  },
];

const PROFILE_LINKS = [
  { label: 'GitHub (raju95yadav)', url: 'https://github.com/raju95yadav' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/raju-kumar95' },
  { label: 'Resume PDF', url: '/raju_resume.pdf' },
];

const Achievements = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };

    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  return (
    <section id="achievements" className="py-12 sm:py-16 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5852] block mb-2">
            04 // CREDENTIALS &amp; BENCHMARKS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
            Achievements &amp; Certificate
          </h2>
        </div>
        <p className="font-mono text-xs text-[#5A5852] max-w-sm text-left sm:text-right">
          Verified internship certification, production deployments, and test audits.
        </p>
      </div>

      {/* 1. TOP 4-ROW HIGHLIGHT STRIP */}
      <div className="border-t border-b border-[#111111] divide-y divide-[#D4D2CA] bg-[#F7F6F2]">
        {BENCHMARK_ROWS.map((row, idx) => (
          <motion.div
            key={row.metric}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="py-4 sm:py-5 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 items-center gap-3 hover:bg-[#FFFFFF] transition-colors"
          >
            <div className="md:col-span-3 text-left">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                {row.metric}
              </span>
            </div>
            <div className="md:col-span-6 text-left">
              <p className="text-sm sm:text-[15px] font-semibold text-[#111111]">
                {row.title}
              </p>
            </div>
            <div className="md:col-span-3 md:text-right text-left">
              <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 border border-[#D4D2CA] bg-[#F4F3EE] text-[#5A5852]">
                {row.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. TWO-COLUMN SPOTLIGHT BELOW */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Featured Card: Certificate Showcase */}
        <motion.div
          id="certificates"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-[#FFFFFF] border border-[#111111] p-5 sm:p-7 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(17,17,17,0.1)]"
        >
          <div className="space-y-5">
            {/* Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D4D2CA]">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                <GraduationCap size={16} />
                <span>NIT JAMSHEDPUR • OFFICIAL CREDENTIAL</span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#111111] text-[#F4F3EE]">
                REF: NITJSR/CSE/BS/34/2026
              </span>
            </div>

            {/* Certificate Image Preview */}
            <div
              onClick={() => {
                setIsZoomed(false);
                setIsLightboxOpen(true);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsZoomed(false);
                  setIsLightboxOpen(true);
                }
              }}
              aria-label="Open full-size NIT Jamshedpur internship certificate"
              className="group relative border border-[#D4D2CA] hover:border-[#111111] bg-[#F7F6F2] p-2.5 overflow-hidden cursor-pointer transition-colors"
            >
              <img
                src={nitCertImg}
                alt="NIT Jamshedpur Summer Internship Certificate - Raju Kumar"
                className="w-full h-56 sm:h-64 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#111111] text-[#F4F3EE] font-mono text-[10px] font-bold uppercase tracking-wider opacity-90 group-hover:opacity-100">
                Click to Enlarge ↗
              </div>
            </div>

            {/* Caption & Metadata */}
            <div className="text-left space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#111111]">
                Frontend Engineer — &ldquo;Blockchain-based Access Control for Healthcare Applications&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed">
                Official certificate issued to <strong className="text-[#111111]">Raju Kumar (B.Tech CSE student at Guru Ghasidas Vishwavidyalaya, Bilaspur)</strong> upon completing a 2-month Summer Internship (01 June 2026 – 31 July 2026) at the Dept. of CSE, NIT Jamshedpur under <strong className="text-[#111111]">Dr. Dinesh Kumar</strong>. Delivered the React 19 + Tailwind v4 SPA, 5 role dashboards, Web Crypto RSA-OAEP enrollment, L0–L3 consent matrix, and BLS12-381 <code className="font-mono text-[11px] bg-[#F4F3EE] px-1">mcl-wasm</code> decryption sandbox (23/23 Vitest tests passing).
              </p>
            </div>
          </div>

          {/* Two Action Buttons */}
          <div className="mt-6 pt-4 border-t border-[#D4D2CA] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsZoomed(false);
                setIsLightboxOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors cursor-pointer"
            >
              <Eye size={14} />
              <span>View Full Certificate</span>
            </button>

            <a
              href="/Nit_internship-2026.pdf"
              download="NIT_Jamshedpur_Internship_Certificate_Raju_Kumar.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F7F6F2] text-[#111111] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
            >
              <FileText size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>

        {/* Right Card: VERIFIED MILESTONES & LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 bg-[#F7F6F2] border border-[#111111] p-5 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#111111] mb-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111]">
                VERIFIED MILESTONES &amp; LINKS
              </span>
              <span className="font-mono text-[10px] text-[#5A5852]">
                0{VERIFIED_MILESTONES.length} ITEMS
              </span>
            </div>

            <div className="divide-y divide-[#D4D2CA] border-b border-[#D4D2CA]">
              {VERIFIED_MILESTONES.map((item) =>
                item.external ? (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-4 flex items-center justify-between gap-3 text-left hover:pl-1.5 transition-all"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#111111] group-hover:underline underline-offset-4">
                        {item.title}
                      </div>
                      <div className="font-mono text-[11px] text-[#5A5852] mt-0.5">
                        {item.meta}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-[#111111] flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ) : (
                  <div
                    key={item.title}
                    className="py-4 flex items-center justify-between gap-3 text-left"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#111111] flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-[#111111] flex-shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <div className="font-mono text-[11px] text-[#5A5852] mt-0.5">
                        {item.meta}
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#D4D2CA] bg-[#FFFFFF] text-[#5A5852] flex-shrink-0">
                      {item.badge}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Bottom Profile Directory Links */}
          <div className="pt-6 mt-6">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-3 text-left">
              PROFILES &amp; DOCUMENTS
            </span>
            <div className="flex flex-wrap gap-2">
              {PROFILE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FFFFFF] border border-[#111111] font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zoomable Certificate Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            <div
              className="fixed inset-0 bg-[#111111]/75 backdrop-blur-[2px]"
              onClick={() => setIsLightboxOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#F4F3EE] max-w-4xl w-full border border-[#111111] shadow-[12px_12px_0px_0px_rgba(17,17,17,0.3)] z-10 flex flex-col max-h-[92vh] overflow-hidden"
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
                    onClick={() => setIsZoomed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] border border-[#111111] font-mono text-xs font-bold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                  >
                    {isZoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                    <span>{isZoomed ? 'Fit Screen' : 'Zoom In'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    className="p-2 border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                    aria-label="Close certificate lightbox"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex items-center justify-center bg-[#E8E6DF]">
                <img
                  src={nitCertImg}
                  alt="NIT Jamshedpur Summer Internship Certificate - Raju Kumar"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className={`bg-[#FFFFFF] border border-[#111111] object-contain transition-all duration-300 ${
                    isZoomed
                      ? 'w-full h-auto cursor-zoom-out'
                      : 'max-h-[68vh] w-auto cursor-zoom-in'
                  }`}
                />
              </div>

              <div className="px-5 py-3 border-t border-[#D4D2CA] bg-[#F7F6F2] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#5A5852]">
                  01 June 2026 – 31 July 2026 • Mentored by Dr. Dinesh Kumar (CSE, NIT Jamshedpur)
                </span>
                <a
                  href="/Nit_internship-2026.pdf"
                  download="NIT_Jamshedpur_Internship_Certificate_Raju_Kumar.pdf"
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

export default Achievements;
