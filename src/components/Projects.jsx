import { useState } from 'react';
import {
  ExternalLink,
  FileText,
  Plus,
  Minus,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';
import talkSphereImg from '../assets/talk-sphere.png';
import glamBeautyImg from '../assets/glam-beauty.png';
import healthcareBlockchainImg from '../assets/healthcare-blockchain.jpg';

const PROJECTS_DATA = [
  {
    id: 'talk-sphere',
    index: '01',
    title: 'TalkSphere',
    domainTag: 'REAL-TIME COMM & AI',
    browserUrl: 'talk-sphere-pi.vercel.app',
    subtitle: 'Unified Real-Time Chat, Notes & Document-Grounded AI Workspace',
    category: 'Full Stack • Real-Time & AI',
    stackSummary: 'React 19, Express 5, MongoDB, Redis 7, Socket.io, LiveKit SFU, BullMQ',
    year: '2026',
    impactSummary: '2,000 VUs Audited • 0% Socket Drops • 10.56ms p95 Lag',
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
      'A unified real-time communication and AI collaboration platform built with React 19, Express 5, MongoDB, and Redis 7. Combines 1-on-1 & RBAC group chat, hybrid WebRTC P2P (ephemeral HMAC-SHA1 Coturn TURN + pc.restartIce) and LiveKit O(N) SFU calling, WhatsApp-style QR device linking, 1-click personal note sharing, and SSE streaming Gemini AI + BullMQ Document RAG.',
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
    index: '02',
    title: 'Glam-Beauty',
    domainTag: '3-REPO E-COMMERCE',
    browserUrl: 'beauty-glam-five.vercel.app',
    subtitle: 'Decoupled 3-Repo Luxury Cosmetics Storefront, Admin & GST Ecosystem',
    category: 'Full Stack • E-Commerce',
    stackSummary: 'React 19 & 18, Express 5.2, MongoDB (13 Models), Razorpay, PDFKit, Recharts',
    year: '2025 – 2026',
    impactSummary: '3 Decoupled Repos • HMAC-SHA256 Payments • A4 GST PDFs',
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
    index: '03',
    title: 'Blockchain Healthcare Access Control',
    domainTag: 'SUMMER INTERNSHIP @ NITJSR',
    browserUrl: 'fabric-healthcare-ui / access-control',
    subtitle: '2-Month Summer Internship Project at NIT Jamshedpur (Visiting B.Tech CSE Student, GGV Bilaspur)',
    category: 'Internship Project • Blockchain & Security',
    stackSummary: 'React 19, Vite 8, Tailwind v4, mcl-wasm (BLS12-381), Web Crypto, IPFS, Vitest',
    year: 'Jun – Jul 2026',
    impactSummary: '5 Clinical Portals • In-Browser BGW05 • 23/23 Vitest Pass',
    badges: [
      'Summer Intern @ NITJSR',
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

const Projects = () => {
  const [expandedId, setExpandedId] = useState('talk-sphere');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const scrollToCertificates = () => {
    const el = document.getElementById('certificates');
    if (el) {
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      window.scrollTo({ top: elRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-12 sm:py-16 relative">
      {/* Section Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5852] block mb-2">
            02 // SELECTED ARCHITECTURE &amp; WORK
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
            Featured Projects
          </h2>
        </div>
        <p className="font-mono text-xs text-[#5A5852] max-w-sm text-left sm:text-right">
          Click any row to inspect architecture, stack metadata, and live preview.
        </p>
      </div>

      {/* Editorial Full-Width Interactive Accordion List */}
      <div className="border-t border-b border-[#111111] divide-y divide-[#111111]">
        {PROJECTS_DATA.map((project) => {
          const isExpanded = expandedId === project.id;

          return (
            <div key={project.id} className="bg-[#F4F3EE]">
              {/* Accordion Header Row */}
              <div
                onClick={() => handleToggle(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle(project.id);
                  }
                }}
                aria-expanded={isExpanded}
                className={`group w-full py-6 sm:py-8 px-1 sm:px-2 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors ${
                  isExpanded ? 'bg-[#F7F6F2]' : 'hover:bg-[#F7F6F2]/80'
                }`}
              >
                {/* Left: Index + Giant Bold Title + Domain Tag */}
                <div className="flex flex-wrap items-baseline gap-3 sm:gap-5 text-left">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#5A5852] group-hover:text-[#111111] transition-colors">
                    {project.index}
                  </span>
                  <h3 className="text-2xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight text-[#111111] leading-none group-hover:translate-x-1 transition-transform duration-200">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 border border-[#D4D2CA] bg-[#FFFFFF] text-[#5A5852]">
                    {project.domainTag}
                  </span>
                </div>

                {/* Right: Quick Link + Expand/Collapse (+/-) Indicator */}
                <div className="flex items-center justify-between md:justify-end gap-3 flex-shrink-0">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#111111] bg-[#FFFFFF] hover:bg-[#111111] hover:text-[#F4F3EE] text-[#111111] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenModal(project);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#111111] bg-[#FFFFFF] hover:bg-[#111111] hover:text-[#F4F3EE] text-[#111111] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={13} />
                    </button>
                  )}

                  <span
                    className={`w-9 h-9 flex items-center justify-center border border-[#111111] transition-colors ${
                      isExpanded
                        ? 'bg-[#111111] text-[#F4F3EE]'
                        : 'bg-transparent text-[#111111] group-hover:bg-[#111111] group-hover:text-[#F4F3EE]'
                    }`}
                    aria-hidden="true"
                  >
                    {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </div>
              </div>

              {/* Expanded 2-Column Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden bg-[#F7F6F2] border-t border-[#D4D2CA]"
                  >
                    <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      {/* Left Column: Summary + 2x2 Metadata Grid + Actions */}
                      <div className="lg:col-span-6 space-y-6 text-left">
                        <p className="text-sm sm:text-[15px] text-[#5A5852] leading-relaxed">
                          {project.description}
                        </p>

                        {/* 2x2 Bordered Metadata Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#D4D2CA] bg-[#FFFFFF]">
                          <div className="p-3.5 border-r border-b border-[#D4D2CA]">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-1">
                              CATEGORY
                            </span>
                            <span className="text-xs font-bold text-[#111111]">
                              {project.category}
                            </span>
                          </div>
                          <div className="p-3.5 border-r border-b border-[#D4D2CA]">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-1">
                              YEAR
                            </span>
                            <span className="text-xs font-bold text-[#111111]">
                              {project.year}
                            </span>
                          </div>
                          <div className="p-3.5 border-r border-b border-[#D4D2CA]">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-1">
                              STACK
                            </span>
                            <span className="text-xs font-semibold text-[#111111] leading-snug block">
                              {project.stackSummary}
                            </span>
                          </div>
                          <div className="p-3.5 border-r border-b border-[#D4D2CA]">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5852] mb-1">
                              IMPACT / METRICS
                            </span>
                            <span className="text-xs font-bold text-[#111111] leading-snug block">
                              {project.impactSummary}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={14} />
                            </a>
                          )}

                          {project.secondaryLiveUrl && (
                            <a
                              href={project.secondaryLiveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] text-[#111111] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
                            >
                              <span>{project.secondaryLiveLabel || 'Admin'}</span>
                              <ExternalLink size={13} />
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FFFFFF] text-[#111111] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight size={14} />
                            </a>
                          )}

                          {project.isInternshipProject && (
                            <button
                              type="button"
                              onClick={scrollToCertificates}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#111111] text-[#F4F3EE] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#2A2A2A] transition-colors cursor-pointer"
                            >
                              <ShieldCheck size={14} />
                              <span>Internship Certificate</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleOpenModal(project)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F4F3EE] text-[#111111] border border-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-[#F4F3EE] transition-colors cursor-pointer"
                          >
                            <FileText size={14} />
                            <span>Full Case Study</span>
                          </button>
                        </div>
                      </div>

                      {/* Right Column: Dark-Framed macOS Browser Preview Window */}
                      <div className="lg:col-span-6">
                        <div
                          onClick={() => handleOpenModal(project)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleOpenModal(project);
                            }
                          }}
                          aria-label={`Open full case study for ${project.title}`}
                          className="group/browser bg-[#141414] border border-[#111111] shadow-[10px_10px_0px_0px_rgba(17,17,17,0.12)] overflow-hidden cursor-pointer"
                        >
                          {/* macOS Title Bar (#141414 with 3 traffic lights + URL bar) */}
                          <div className="px-3.5 py-2.5 bg-[#141414] border-b border-[#262626] flex items-center justify-between gap-3">
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                            </div>

                            <div className="flex-1 max-w-xs mx-auto px-3 py-1 bg-[#1F1F1F] border border-[#2E2E2E] text-center font-mono text-[10px] text-[#A3A3A3] truncate">
                              {project.browserUrl}
                            </div>

                            <span className="font-mono text-[10px] text-[#737373] hidden sm:inline">
                              ↗
                            </span>
                          </div>

                          {/* Screenshot Viewport with Smooth Hover Zoom */}
                          <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
                            <img
                              src={project.image}
                              alt={`${project.title} preview`}
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/browser:scale-[1.04]"
                            />
                            <div className="
                              absolute bottom-3 right-3 px-2.5 py-1 bg-[#111111]/90 text-[#F4F3EE]
                              border border-[#333333] font-mono text-[10px] uppercase tracking-wider
                              opacity-0 group-hover/browser:opacity-100 transition-opacity duration-200
                            ">
                              Inspect Case Study ↗
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
