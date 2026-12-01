import {
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Eye,
  BookMarked,
  FileText,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  SectionHeader,
  SectionReveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

const EXPERIENCES = [
  {
    id: 'nit-jamshedpur',
    role: 'Frontend Engineer Intern (2-Month Summer Internship)',
    company: 'National Institute of Technology (NIT) Jamshedpur',
    department: 'Dept. of Computer Science & Engineering (CSE)',
    location: 'Jamshedpur, India',
    period: '01 June 2026 – 31 July 2026 (2 Months)',
    badge: 'Frontend Engineer • Verified',
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    icon: <GraduationCap className="text-emerald-600 dark:text-emerald-400" size={24} />,
    supervisor: 'Dr. Dinesh Kumar (Assistant Professor, Dept. of CSE)',
    refNo: 'NITJSR/CSE/BS/34/2026',
    project: 'Blockchain-Based Access Control for Healthcare Applications',
    description:
      'Served for 2 months as Frontend Engineer under Dr. Dinesh Kumar at NIT Jamshedpur, owning the React 19 + Vite 8 + Tailwind CSS v4 client application and in-browser cryptography workflows for a Hyperledger Fabric + IPFS + BGW05 healthcare access control framework.',
    highlights: [
      'Engineered 5 role-tailored clinical workspaces (Patient, Doctor, Nurse, Accountant, Admin) protected by PrivateRoute guards, role-mapped Sidebar navigation, and renderSection() hash validation.',
      'Built the 4-step Decentralized Identity Enrollment Wizard (react-hook-form + live Org1MSP / ABAC_V2 JSON preview) generating 2048-bit RSA-OAEP keys via Web Crypto, deterministic UID-XXXXXXXX SHA-256 fingerprints, and 1-click .pem exports.',
      'Implemented the interactive L0–L3 Access Clearance Matrix, strict Upload.jsx security gate (10 MB cap, .pdf/.png/.jpg/.jpeg allowlist, .exe/.bat/.apk blocklist), and a 4s-polling Blockchain Explorer with a Framer Motion Inspector Drawer.',
      'Developed the in-browser BGW05 BLS12-381 Broadcast Decryption sandbox (/test-bgw via mcl-wasm + HKDF-SHA256 + AES-256-GCM) so private keys d_i never leave the browser.',
      'Verified client reliability across 7 Vitest + React Testing Library suites (23/23 tests passing, 0 failed, 0 skipped), including real Node webcrypto unit tests and mocked UI flows.',
    ],
    technologies: [
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'Framer Motion',
      'React Hook Form',
      'Hyperledger Fabric REST',
      'mcl-wasm (BLS12-381)',
      'Web Crypto API',
      'IPFS Client',
      'Vitest (23/23 Pass)',
    ],
    hasCertificate: true,
    hasPdfLetter: true,
  },
  {
    id: 'fullstack-systems',
    role: 'Full-Stack MERN & Real-Time Systems Developer',
    company: 'Independent Engineering & Open Source',
    department: 'TalkSphere & Glam-Beauty Ecosystems',
    location: 'Remote • India',
    period: '2024 – Present',
    badge: 'Production Deployed',
    badgeBg: 'bg-indigo-500/10 text-indigo-600 dark:text-cyan-300 border-indigo-500/25',
    icon: <Briefcase className="text-indigo-600 dark:text-cyan-400" size={24} />,
    description:
      'Designed, built, and cloud-deployed multi-service full-stack web applications spanning real-time WebRTC/SFU communication, async Document RAG pipelines, and decoupled e-commerce platforms.',
    highlights: [
      'TalkSphere: Unified 1-on-1 & RBAC group chat, WebRTC P2P + Coturn HMAC TURN + LiveKit O(N) SFU calling, WhatsApp-style QR linking, 1-click Personal Note sharing, and BullMQ 768-dim Gemini Document RAG (audited up to 2,000 VUs with 0% socket drops).',
      'Glam-Beauty: Engineered a decoupled 3-repo ecosystem (beauty-glam React 19 storefront, beauty-admin React 18 + Recharts console, beauty-back Express 5 + Mongoose 9 API) with Razorpay HMAC-SHA256 verification, PDFKit A4 GST invoicing, and Cloudinary streaming.',
      'Enforced production security & observability: dual 7d/30d JWTs, bcryptjs-hashed OTPs, Google OAuth 2.0, Cross-App Admin SSO, rate limiting, Helmet, and MongoDB cursor pagination.',
    ],
    technologies: [
      'React 19 & 18',
      'Node.js & Express 5',
      'MongoDB & Mongoose 9',
      'Redis 7 & BullMQ',
      'Socket.io 4.8',
      'WebRTC & LiveKit SFU',
      'Google Gemini & Groq',
      'Razorpay HMAC-SHA256',
      'PDFKit & Recharts',
      'Docker & Nginx',
    ],
  },
];

const COURSES = [
  'Computer Programming',
  'Computer Networks',
  'Computer Org & Architecture',
  'Operating Systems',
  'Digital Logic & Design',
  'IoT',
  'System Software',
  'Software Engineering',
  'Discrete Mathematics',
  'RDBMS',
  'Parallel Computing',
  'Theory of Computation (TOC)',
];

const Experience = () => {
  const handleCertificateClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('certificates');
    if (element) {
      const offset = 84;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="experience" className="py-12 relative">
      <SectionHeader
        badge="Work & Research Experience"
        icon={<Briefcase size={14} />}
        title="Experience & Achievements"
        subtitle="2-month Frontend Engineering Summer Internship at NIT Jamshedpur alongside production-deployed full-stack systems."
      />

      {/* Experience Cards */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {EXPERIENCES.map((exp, idx) => (
          <SectionReveal key={exp.id} delay={idx * 0.08}>
            <SpotlightCard
              glowColor={
                exp.hasCertificate ? 'rgba(16, 185, 129, 0.14)' : 'rgba(99, 102, 241, 0.14)'
              }
              className={`glass p-6 sm:p-8 rounded-3xl border shadow-xl group ${
                exp.hasCertificate
                  ? 'border-emerald-500/35 dark:border-emerald-500/30'
                  : 'border-slate-200/70 dark:border-slate-800/80'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1 text-left">
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-2xl border ${
                          exp.hasCertificate
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/70 dark:border-emerald-800/50'
                            : 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-100 dark:border-indigo-900/50'
                        }`}
                      >
                        {exp.icon}
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
                          <Building2 size={15} />
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${exp.badgeBg}`}
                    >
                      {exp.badge}
                    </span>
                  </div>

                  {/* Metadata Strip */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium text-slate-600 dark:text-slate-400 my-4 py-2.5 px-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200/60 dark:border-slate-800/60">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-indigo-500 dark:text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-indigo-500 dark:text-cyan-400" />
                      {exp.location}
                    </span>
                    {exp.supervisor && (
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-500" />
                        Mentor: {exp.supervisor}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {exp.project && (
                    <div className="mb-5 p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-800/40">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                        Research Project Topic
                      </span>
                      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        &ldquo;{exp.project}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Contributions */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
                      Key Engineering Contributions:
                    </span>
                    {exp.highlights.map((item, hIdx) => (
                      <motion.div
                        key={hIdx}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: hIdx * 0.04 }}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          size={16}
                          className={`flex-shrink-0 mt-0.5 ${
                            exp.hasCertificate ? 'text-emerald-500' : 'text-cyan-500'
                          }`}
                        />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/50 dark:border-slate-800/60">
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certificate Banner */}
              {exp.hasCertificate && (
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-3 flex-wrap bg-gradient-to-r from-emerald-500/8 via-cyan-500/5 to-indigo-500/8 p-4 rounded-2xl">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <ShieldCheck size={17} className="text-emerald-500" />
                    <span>Official Summer Internship Certificate (Ref: {exp.refNo})</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {exp.hasPdfLetter && (
                      <a
                        href="/Nit_internship-2026.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-cyan-500/40 text-xs font-semibold transition-all"
                      >
                        <FileText size={14} />
                        <span>Certificate PDF</span>
                      </a>
                    )}
                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      href="#certificates"
                      onClick={handleCertificateClick}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20"
                    >
                      <Eye size={14} />
                      <span>Inspect Credential</span>
                    </motion.a>
                  </div>
                </div>
              )}
            </SpotlightCard>
          </SectionReveal>
        ))}
      </div>

      {/* Education & Coursework */}
      <div className="mt-20 pt-12 border-t border-slate-200/60 dark:border-slate-800/60">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Education &amp; Academic Background
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            B.Tech Computer Science &amp; Engineering foundation and core systems coursework.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          <SectionReveal className="lg:col-span-5">
            <SpotlightCard className="glass p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/70 shadow-xl h-full text-left group">
              <div className="space-y-6 flex-1">
                <div className="inline-flex p-3.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-cyan-400 rounded-2xl shadow-sm">
                  <GraduationCap size={28} />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    Bachelor of Technology
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                    Computer Science &amp; Engineering
                  </h4>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Building strong foundations in algorithms, operating systems, distributed networks, and database internals.
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800/80 pt-6 mt-8 space-y-3">
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400 text-sm">
                  <BookMarked size={16} className="text-indigo-500 dark:text-cyan-400" />
                  <span>Guru Ghasidas Vishwavidyalaya</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400 text-sm">
                  <MapPin size={16} className="text-indigo-500 dark:text-cyan-400" />
                  <span>Bilaspur, India</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400 text-sm font-semibold">
                  <Calendar size={16} className="text-indigo-500 dark:text-cyan-400" />
                  <span>Expected Graduation: 2027</span>
                </div>
              </div>
            </SpotlightCard>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="glass p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/70 shadow-xl h-full text-left group">
              <div className="space-y-4 flex-1">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  Relevant Coursework
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Core CS subjects applied directly across distributed WebSockets, cryptography, and schema design.
                </p>

                <StaggerContainer className="flex flex-wrap gap-2 pt-2">
                  {COURSES.map((course, idx) => (
                    <StaggerItem key={idx}>
                      <span className="inline-block px-3.5 py-2 text-xs sm:text-sm font-medium bg-slate-100/85 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800/80 rounded-xl hover:border-cyan-500/50 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-default">
                        {course}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/25 border border-indigo-100 dark:border-cyan-500/20">
                <p className="text-xs sm:text-sm text-indigo-950 dark:text-cyan-200/90 leading-relaxed">
                  💡 <strong>Practical CS Application:</strong> Applied Computer Networks &amp; OS concurrency to WebRTC/Coturn signaling and BullMQ workers in{' '}
                  <strong>TalkSphere</strong>, RDBMS &amp; aggregation pipelines in <strong>Glam-Beauty</strong>, and Applied Cryptography in{' '}
                  <strong>NIT Jamshedpur&apos;s Hyperledger Fabric Healthcare UI</strong>.
                </p>
              </div>
            </SpotlightCard>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
