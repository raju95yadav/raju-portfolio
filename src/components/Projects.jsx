import { useState } from 'react';
import {
  Search,
  ExternalLink,
  FileText,
  Sparkles,
  Award,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';
import talkSphereImg from '../assets/talk-sphere.png';
import glamBeautyImg from '../assets/glam-beauty.png';
import healthcareBlockchainImg from '../assets/healthcare-blockchain.jpg';
import { SectionHeader, SectionReveal, SpotlightCard } from './MotionPrimitives';

const PROJECTS_DATA = [
  {
    id: 'talk-sphere',
    title: 'TalkSphere',
    subtitle: 'Unified Real-Time Chat, Notes & Document-Grounded AI Workspace',
    category: 'Full Stack • Real-Time & AI',
    filterCategories: ['Full Stack', 'Real-Time & AI'],
    badges: [
      'LiveKit O(N) SFU + WebRTC',
      'BullMQ Document RAG',
      'QR Device Linking',
      '2,000 VU Audited',
    ],
    tags: [
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'Node.js',
      'Express 5',
      'MongoDB (Mongoose 9)',
      'Redis 7 + BullMQ',
      'Socket.io 4.8',
      'WebRTC & Coturn',
      'LiveKit SFU',
      'Google Gemini + Groq',
      'Cloudinary CDN',
      'WaveSurfer.js',
    ],
    image: talkSphereImg,
    description:
      'A unified real-time communication and AI collaboration workspace built with React 19, Express 5, MongoDB, and Redis 7. Combines 1-on-1 & RBAC group chat, hybrid WebRTC P2P (HMAC-SHA1 Coturn TURN) + LiveKit O(N) SFU calling, WhatsApp-style QR device linking, 1-click personal note sharing, and SSE streaming Gemini AI + BullMQ Document RAG.',
    liveUrl: 'https://talk-sphere-pi.vercel.app/',
    githubUrl: 'https://github.com/raju95yadav/talk-sphere',
    metrics: [
      { label: 'Calling Topology', value: 'P2P + LiveKit SFU' },
      { label: 'Document RAG', value: 'BullMQ + 768-dim' },
      { label: 'Load Benchmark', value: '2,000 VU • 0% Drop' },
      { label: 'Auth & Devices', value: 'OTP, OAuth & QR' },
    ],
    features: [
      'Hybrid Calling Architecture: Native RTCPeerConnection P2P with 2h ephemeral HMAC-SHA1 Coturn TURN & automatic pc.restartIce() for 1-on-1 calls, plus LiveKit SFU (O(N) uplink, adaptiveStream, dynacast) for group calls',
      'Dual-Mode AI & Document RAG: SSE streaming Gemini + Groq Llama 3.3 chat protected by an 8s Circuit Breaker, plus async BullMQ worker parsing .pdf/.docx/.txt/.md into 768-dim vector embeddings with RagSourcesCard citations',
      'Passwordless Multi-Device Auth: bcryptjs-hashed 6-digit Email OTP (5-attempt lockout), Google OAuth 2.0, WhatsApp-style QR Code device linking (html5-qrcode), and 7d/30d dual JWTs synced across tabs via BroadcastChannel',
      'Real-Time Messaging & RBAC Groups: Optimistic UI (tempId), cursor pagination (30/page), sent/delivered/read ticks, replies, edits, reactions, WaveSurfer.js voice notes, and Admin/Moderator/Member group controls',
      'Side-by-Side Personal Notes & Media Controls: Full Notes CRUD with real-time multi-tab sync, 1-click Share cloning notes into chat, Cloudinary raw/auto CDN uploads, and WhatsApp-style Wi-Fi/Mobile auto-download controls',
      'Production Scaling & Verification: Docker Compose cluster (Nginx ip_hash + 3 Node replicas + Redis Adapter + Coturn + LiveKit), 8 backend verification scripts, and 7 load-test scenarios (10.56ms event-loop p95 lag)',
    ],
    techDetails: [
      {
        name: 'React 19 & 5 Contexts',
        role: 'SPA structured around Theme, Auth, Socket, Call, and Notification contexts with Axios 401 refresh queues',
      },
      {
        name: 'Socket.io + Redis 7 Adapter',
        role: 'Multi-replica WebSocket sync across 35+ events, Redis presence socket sets, and active call locks',
      },
      {
        name: 'WebRTC + Coturn + LiveKit SFU',
        role: 'Stateless HMAC-SHA1 TURN relay & ICE restart for 1-on-1 calls; O(N) SFU rooms for group video',
      },
      {
        name: 'BullMQ + Gemini Embeddings',
        role: 'HTTP 202 async ingestion extracting digital text (pdf-parse, mammoth) and indexing 768-dim vectors in MongoDB',
      },
      {
        name: 'Express 5 + Mongoose 9',
        role: '11 REST modules, 12 schemas with compound & TTL indexes, rate limiters, and envValidator guardrails',
      },
      {
        name: 'Cloudinary & WaveSurfer.js',
        role: 'Persistent CDN media/raw document routing paired with canvas waveform audio playback',
      },
    ],
    caseStudy: {
      problem:
        'Students, developers, and small teams constantly switch across 4–5 disconnected apps for messaging, group calls, personal notes, AI chat, and searching PDFs—while naive P2P group video saturates uplinks at O(N²).',
      solution:
        'TalkSphere unifies 1-on-1 & RBAC group messaging, hybrid WebRTC/LiveKit SFU calling, side-by-side Notes with 1-click chat sharing, and an async BullMQ Document RAG AI assistant inside one passwordless workspace.',
      architecture:
        'React 19 + Vite 8 SPA communicates over HTTPS (REST + fetch ReadableStream SSE) and WSS (Socket.io) with an Express 5 backend. Redis 7 powers Socket.io Pub/Sub clustering, multi-tab presence, and BullMQ RAG workers, while MongoDB Atlas stores 12 schemas with cursor pagination and vector search.',
      challenges:
        'Preventing heavy PDF parsing/embedding from blocking the Node.js event loop, recovering mid-call WebRTC network drops behind symmetric NATs, and avoiding presence broadcast storms across multi-tab sessions.',
      learnings:
        'Mastered HTTP 202 + BullMQ background pipelines, Circuit Breaker resilience around LLM APIs, Coturn ephemeral HMAC-SHA1 credential generation, LiveKit SFU integration, and 2,000-VU load benchmarking.',
    },
  },
  {
    id: 'glam-beauty',
    title: 'Glam-Beauty',
    subtitle: 'Decoupled 3-Repo Luxury Cosmetics Storefront, Admin & GST Ecosystem',
    category: 'Full Stack • E-Commerce',
    filterCategories: ['Full Stack', 'E-Commerce'],
    badges: [
      '3-Repo Architecture',
      'Razorpay HMAC-SHA256',
      'PDFKit A4 GST Invoice',
      'Recharts Analytics',
    ],
    tags: [
      'React 19.2 & 18.3',
      'Vite 7 & 5',
      'Tailwind CSS v4/v3',
      'Node.js',
      'Express 5.2',
      'MongoDB (13 Models)',
      'Razorpay SDK',
      'PDFKit',
      'Recharts 3.8',
      'Cloudinary CDN',
      'Google OAuth & OTP',
      'Helmet + Rate Limit',
    ],
    image: glamBeautyImg,
    description:
      'A decoupled 3-repository cosmetics e-commerce ecosystem comprising beauty-glam (React 19 Customer Storefront), beauty-admin (React 18 Executive Console), and beauty-back (Express 5 + Mongoose 9 API across 13 schemas). Features faceted skin-type/ingredient search, Razorpay HMAC-SHA256 verification, 6-stage order tracking, and PDFKit A4 GST tax invoicing.',
    liveUrl: 'https://beauty-glam-five.vercel.app',
    secondaryLiveUrl: 'https://beauty-admin-pied.vercel.app',
    secondaryLiveLabel: 'Admin Portal',
    githubUrl: 'https://github.com/raju95yadav/beauty-glam',
    metrics: [
      { label: 'Ecosystem', value: '3 Decoupled Repos' },
      { label: 'Payments', value: 'Razorpay HMAC + COD' },
      { label: 'Invoicing', value: 'PDFKit A4 GST (18%)' },
      { label: 'Analytics', value: 'Recharts + Mongo Agg' },
    ],
    features: [
      'Decoupled 3-Repo Architecture: Independent Customer Storefront (React 19.2) and Admin Console (React 18.3 + Recharts 3.8) deployed on Vercel, sharing one hardened Express 5.2 REST API across 14 route modules',
      'Beauty-Domain Faceted Discovery: Dynamic MongoDB $distinct & $aggregate filters (GET /api/products/filters) for category, brand, skinType[], ingredients[], and price bounds with 400ms lodash/debounce URL sync',
      'Passwordless Customer & Cross-App Admin Auth: 6-digit Email OTP (Gmail SMTP SSL) & Google OAuth 2.0 for customers, bcryptjs password login for admins, plus Cross-App SSO redirect validated via jwt-decode',
      'Razorpay Payment Orchestration & COD: Server-side razorpay.orders.create in paise, HMAC-SHA256 signature verification via Node crypto, pre-flight stock validation, atomic stock deduction, and cancellation restocking',
      '6-Stage Order Tracking & PDFKit GST Invoices: Visual fulfillment timeline (Order Placed → Delivered) with timestamped statusLogs[] and instant downloadable A4 GST invoices (9% CGST + 9% SGST) streamed via pdfkit',
      'Admin Analytics & Cloudinary RAM Streaming: Recharts AreaChart & PieChart KPIs, low-stock (<= 5) Quick Restock modal, 15-day MongoDB TTL notifications, CSV subscriber export, and multer.memoryStorage() CDN uploads',
    ],
    techDetails: [
      {
        name: 'beauty-glam (React 19.2 + Vite 7)',
        role: 'Lazy-loaded storefront with Auth, Cart, Wishlist, and Theme React Contexts plus debounced URL filters',
      },
      {
        name: 'beauty-admin (React 18.3 + Recharts)',
        role: 'RBAC management portal with AreaChart/PieChart KPIs, Quick Restock modal, 7-status order pipeline & CSV export',
      },
      {
        name: 'beauty-back (Express 5.2 + Mongoose 9)',
        role: '14 REST route modules, 13 schemas, Helmet, CORS allowlist, rate limiting (100 req/15m), and centralized error middleware',
      },
      {
        name: 'Razorpay SDK + Node crypto',
        role: 'Creates INR paise orders and verifies razorpay_signature using HMAC-SHA256 before stock deduction',
      },
      {
        name: 'PDFKit + Cloudinary MemoryStream',
        role: 'Streams binary A4 GST tax invoices and buffers multi-image uploads directly in RAM to Cloudinary CDN',
      },
      {
        name: 'Nodemailer + Google Auth Library',
        role: 'Passwordless 5-minute Email OTP delivery and cryptographic Google ID token verification',
      },
    ],
    caseStudy: {
      problem:
        'Generic e-commerce templates mix customer and admin bundles, lack cosmetics-specific skin-type and ingredient filtering, rely on local disk uploads that break on serverless hosts, and skip server-side payment signature verification.',
      solution:
        'Glam-Beauty separates customer shopping and store operations into independent SPAs backed by one Express 5 + MongoDB Atlas API featuring faceted aggregation discovery, HMAC-SHA256 Razorpay verification, Cloudinary streaming, and PDFKit GST invoicing.',
      architecture:
        'Three independent Git repositories deployed on Vercel (beauty-glam, beauty-admin, beauty-back). Both frontends communicate via Axios JWT interceptors; backend controllers enforce protect + admin RBAC, pre-flight stock checks, and 15-day TTL admin notifications.',
      challenges:
        'Handling stateless cross-app Admin SSO safely without leaving tokens in browser history (solved via synchronous extraction + window.history.replaceState), preventing overselling under concurrent orders, and streaming images without ephemeral disk writes.',
      learnings:
        'Mastered decoupled multi-repo deployment, MongoDB $distinct/$aggregate pipelines, HMAC-SHA256 payment verification, PDFKit binary streaming, and RAM-buffered Cloudinary uploads.',
    },
  },
  {
    id: 'healthcare-blockchain',
    title: 'Blockchain Healthcare Access Control',
    subtitle: 'NIT Jamshedpur Summer Internship — Frontend & Client Crypto Layer',
    category: 'Internship • Blockchain & Security',
    filterCategories: ['Internship & Crypto', 'Blockchain & Security'],
    badges: [
      'NIT Jamshedpur Intern',
      'Hyperledger Fabric UI',
      'BLS12-381 mcl-wasm',
      '23/23 Vitest Pass',
    ],
    tags: [
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'Framer Motion',
      'React Router v7',
      'React Hook Form',
      'Axios',
      'mcl-wasm (BLS12-381)',
      'Web Crypto API',
      'IPFS Client',
      'Recharts',
      'Vitest + RTL',
    ],
    image: healthcareBlockchainImg,
    isInternshipProject: true,
    internshipBadge: 'NIT Jamshedpur • 2-Month Internship (Jun–Jul 2026)',
    description:
      'Engineered the complete React 19 + Tailwind CSS v4 frontend & client-side cryptography layer during a 2-month Summer Internship at NIT Jamshedpur (under Dr. Dinesh Kumar). Abstracts Hyperledger Fabric, IPFS, 2048-bit RSA-OAEP Web Crypto, and in-browser Boneh–Gentry–Waters (BGW05) BLS12-381 pairing decryption into 5 role-based clinical workspaces.',
    metrics: [
      { label: 'Tenure & Role', value: '2 Mos • Frontend Eng' },
      { label: 'Pairing Crypto', value: 'BLS12-381 mcl-wasm' },
      { label: 'Role Portals', value: '5 Clinical Workspaces' },
      { label: 'Automated QA', value: '23/23 Vitest Pass' },
    ],
    features: [
      '5 Role-Tailored Workspaces (Patient, Doctor, Nurse, Accountant, Admin) protected by dual-layer PrivateRoute guards, dynamic Sidebar filtering, and Dashboard renderSection() hash validation',
      '4-Step Identity Enrollment Wizard (EnrollmentWizard.jsx): React Hook Form validation, live Org1MSP / ABAC_V2 JSON AttributePreview, browser 2048-bit RSA-OAEP keygen, deterministic UID-XXXXXXXX SHA-256 fingerprint, and 1-click .pem download',
      'Interactive L0–L3 Access Clearance Matrix & Consent Workflow: Patients inspect per-role permissions (Doctor, Nurse, Lab, Accountant, Public), approve/reject pending requests, and audit Who Accessed My Data logs',
      'In-Browser BGW05 BLS12-381 Decryption Sandbox (/test-bgw): Fetches public key & IPFS ciphertext in parallel and executes pairing math via mcl-wasm + HKDF-SHA256 + AES-256-GCM without exposing secret keys d_i',
      'Strict File Upload Security Gate (Upload.jsx): Enforces 10 MB size cap, .pdf/.png/.jpg/.jpeg allowlist, blocks .exe/.bat/.apk payloads, cleans up URL.createObjectURL handles, and renders IPFS CID + TxID receipts',
      'Live Blockchain Explorer & Verified Test Suite: 4s-polling Explorer with horizontal Block cards, Merkle roots, Framer Motion Inspector Drawer, ErrorBoundary isolation, and 7/7 Vitest suites (23/23 tests passing)',
    ],
    techDetails: [
      {
        name: 'React 19 + Vite 8 + Tailwind v4',
        role: 'Modular SPA with Light/Dark CSS-variable theme tokens, Framer Motion drawers, and ErrorBoundary containment',
      },
      {
        name: 'mcl-wasm (BLS12-381 WASM)',
        role: 'Executes BGW05 Broadcast Encryption pairing math e(C1, hi) / e(di * prod, C0) directly in browser WebAssembly',
      },
      {
        name: 'Browser Web Crypto API',
        role: 'Hardware-accelerated 2048-bit RSA-OAEP keygen, SHA-256 UID fingerprinting, HKDF-SHA256, and AES-256-GCM/CBC',
      },
      {
        name: 'Hyperledger Fabric & IPFS Clients',
        role: 'apiService.js (11 REST gateway wrappers) & ipfsService.js (proxy + daemon fallback arraybuffer downloads)',
      },
      {
        name: 'React Hook Form + Router v7',
        role: 'Multi-step enrollment & 5-step login wizards with live watch() attribute previews and PrivateRoute guards',
      },
      {
        name: 'Vitest + React Testing Library',
        role: '7 verified test suites (23/23 passing) covering live Node webcrypto ops, upload security gates, and role dashboards',
      },
    ],
    caseStudy: {
      problem:
        'Centralized hospital EHRs suffer from opaque RBAC tables and mutable audit logs, while raw Hyperledger Fabric chaincode CLIs, X.509 certificates, IPFS CIDs, and BLS12-381 pairing headers are unusable by patients and clinicians.',
      solution:
        'Built a human-centered React 19 + WebAssembly frontend that hides cryptographic and distributed-ledger complexity behind guided wizards, an interactive L0–L3 clearance matrix, and 1-click in-browser decryption.',
      architecture:
        'Layered SPA (layouts/ → pages/ → components/ → services/ & src/bgw/ → hooks/) communicating via Axios with an Express/Hyperledger Fabric REST gateway and IPFS daemon while keeping private keys and plaintext decryption inside browser WebCrypto/WASM memory.',
      challenges:
        'Bundling mcl-wasm BLS12-381 cleanly in Vite 8, enforcing strict client-side file & recipient ID bounds before WASM curve arithmetic, and maintaining transparent boundaries between live Fabric/BGW endpoints and prototype UI stubs.',
      learnings:
        'Gained hands-on expertise in permissioned enterprise blockchain UX (Hyperledger Fabric), pairing-based WebAssembly cryptography (BGW05), Web Crypto APIs, and disciplined Vitest verification.',
    },
  },
];

const FILTER_OPTIONS = [
  'All',
  'Full Stack',
  'Real-Time & AI',
  'E-Commerce',
  'Internship & Crypto',
];

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(q) ||
      project.subtitle.toLowerCase().includes(q) ||
      project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      project.description.toLowerCase().includes(q);

    const matchesFilter =
      selectedFilter === 'All' || project.filterCategories.includes(selectedFilter);

    return matchesSearch && matchesFilter;
  });

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const scrollToCertificates = () => {
    const el = document.getElementById('certificates');
    if (el) {
      const offset = 84;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      window.scrollTo({ top: elRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-12 relative">
      <SectionHeader
        badge="Production & Research Systems"
        icon={<Sparkles size={14} />}
        title="Featured Projects & Case Studies"
        subtitle="Explore TalkSphere, Glam-Beauty, and the NIT Jamshedpur Blockchain Healthcare Access Control platform—each backed by verified architectures and deep case studies."
      />

      {/* Filter & Search Bar */}
      <SectionReveal className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center mb-10">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 bg-slate-100/90 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
          {FILTER_OPTIONS.map((opt) => {
            const active = selectedFilter === opt;
            return (
              <button
                key={opt}
                onClick={() => setSelectedFilter(opt)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 shadow-md shadow-indigo-600/20"
                  />
                )}
                <span className="relative z-10">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80 flex-shrink-0">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search WebRTC, RAG, Razorpay, Fabric..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-800 dark:text-slate-100 text-sm transition-all shadow-sm"
          />
        </div>
      </SectionReveal>

      {/* Responsive Grid: 2 columns on md+, 3rd card spans or sits cleanly in 3-col on xl */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <SpotlightCard
                  glowColor={
                    project.isInternshipProject
                      ? 'rgba(16, 185, 129, 0.16)'
                      : 'rgba(6, 182, 212, 0.15)'
                  }
                  className={`group glass rounded-3xl shadow-xl border w-full ${
                    project.isInternshipProject
                      ? 'border-emerald-500/35 dark:border-emerald-500/30 hover:border-emerald-400/60'
                      : 'border-slate-200/70 dark:border-slate-800/80 hover:border-cyan-500/45'
                  } hover:shadow-2xl transition-colors duration-300`}
                >
                  {/* Image Preview */}
                  <div className="relative h-52 sm:h-56 overflow-hidden border-b border-slate-100 dark:border-slate-800/70">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

                    {/* Top Category / Internship Pill */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between items-center gap-2">
                      <span
                        className={`text-white text-[11px] font-bold px-3 py-1 rounded-lg shadow-sm border border-white/15 ${
                          project.isInternshipProject
                            ? 'bg-gradient-to-r from-emerald-600 to-cyan-600'
                            : 'bg-gradient-to-r from-indigo-600 to-cyan-600'
                        }`}
                      >
                        {project.category}
                      </span>
                      {project.isInternshipProject && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-emerald-400/35 text-emerald-300 text-[10px] font-bold">
                          <Award size={12} />
                          NITJSR &apos;26
                        </span>
                      )}
                    </div>

                    {/* Bottom Overlay Spec Badges */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                      {project.badges.slice(0, 3).map((badge, bIdx) => (
                        <span
                          key={bIdx}
                          className="bg-slate-950/85 backdrop-blur-md text-cyan-300 text-[10px] font-semibold px-2.5 py-1 rounded-md border border-cyan-500/30"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 mt-0.5 mb-3">
                        {project.subtitle}
                      </p>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* 2-Column Highlight Metrics */}
                      <div className="grid grid-cols-2 gap-2.5 mb-4 p-3 bg-slate-100/80 dark:bg-slate-900/75 rounded-2xl border border-slate-200/60 dark:border-slate-800/70">
                        {project.metrics.slice(0, 2).map((m, mIdx) => (
                          <div key={mIdx} className="text-left">
                            <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                              {m.label}
                            </span>
                            <span className="text-xs font-bold text-indigo-600 dark:text-cyan-300">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 8).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 rounded-lg"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 8 && (
                          <span className="px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-cyan-300 bg-indigo-50 dark:bg-cyan-950/50 rounded-lg">
                            +{project.tags.length - 8} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {project.isInternshipProject ? (
                      <div className="grid grid-cols-2 gap-2 border-t border-slate-200/60 dark:border-slate-800/70 pt-4">
                        <button
                          onClick={scrollToCertificates}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 font-semibold text-xs transition-all cursor-pointer"
                        >
                          <ShieldCheck size={15} />
                          <span>NITJSR Cert</span>
                        </button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleOpenModal(project)}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:from-emerald-500 hover:to-cyan-500 font-semibold text-xs shadow-md shadow-emerald-600/20 cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Case Study</span>
                        </motion.button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 border-t border-slate-200/60 dark:border-slate-800/70 pt-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-300 font-semibold text-xs transition-all"
                        >
                          <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                          <span>Repo</span>
                        </a>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-300 font-semibold text-xs transition-all"
                        >
                          <ExternalLink size={15} />
                          <span>Live</span>
                        </a>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleOpenModal(project)}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:from-indigo-500 hover:to-cyan-500 font-semibold text-xs shadow-md shadow-indigo-600/20 cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Case Study</span>
                        </motion.button>
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 glass border border-slate-200 dark:border-slate-800 rounded-3xl">
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                No projects found matching &ldquo;{searchQuery}&rdquo;
              </p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
