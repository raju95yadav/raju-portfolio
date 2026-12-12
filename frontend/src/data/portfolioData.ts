import type { PortfolioData } from "../types/portfolio";

export const PORTFOLIO_DATA = {
  hero: {
    greeting: "Hi, I'm",
    name: "Raju Kumar",
    role: "FULL-STACK MERN DEVELOPER | REAL-TIME & AI SYSTEMS",
    headline: "Engineering fault-tolerant MERN applications and real-time systems.",
    intro:
      "I build full-stack web applications, low-latency WebRTC/Socket.io communication platforms, and AI-powered products using React, Next.js, Node.js, Express, and MongoDB.",
    supporting:
      "From dual-portal e-commerce with Razorpay & RBAC to peer-to-peer streaming and blockchain EHR access control, I work across the interface, backend, and data layer.",
    // availability:
    //   "Open to Full-Stack / Frontend Roles. B.Tech CSE at GGV Bilaspur (Oct 2023 – May 2027).",
    resumePath: "/Raju_Kumar_Resume.pdf",
  },
  about: {
    paragraphs: [
      "Hi, I'm Raju — a Full-Stack MERN Developer and B.Tech Computer Science & Engineering student at Guru Ghasidas Vishwavidyalaya (GGV, Central University, NAAC A++ Grade), Bilaspur (Oct 2023 – May 2027), with a CGPA of 7.68/10 (Sem VI SGPA: 7.80).",
      "Backed by a Summer Research Internship in the Department of CSE at NIT Jamshedpur (June–July 2026) under Dr. Dinesh Kumar on Blockchain-based Access Control for Healthcare Applications, I focus on building secure, scalable, production-ready software.",
    ],
  },
  skills: [
    {
      category: "Programming languages",
      skills: ["JavaScript (ES6+)", "Java", "C", "SQL"],
    },
    {
      category: "Frontend & real-time",
      skills: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Vite",
        "Socket.io",
        "WebRTC",
        "Recharts",
        "WaveSurfer.js",
      ],
    },
    {
      category: "Backend & databases",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "RESTful APIs",
        "JWT Authentication",
        "MongoDB Atlas",
      ],
    },
    {
      category: "AI, cloud & integrations",
      skills: ["Google Gemini API", "Cloudinary", "Razorpay", "Firebase", "Vercel"],
    },
    {
      category: "Blockchain & security",
      skills: ["Hyperledger Fabric", "Smart Contracts", "IPFS", "AES-256-CBC"],
    },
    {
      category: "Tools & workflows",
      skills: ["Git", "GitHub", "Postman", "VS Code"],
    },
  ],
  experience: [
    {
      id: "nit-jamshedpur-2026",
      title: "Summer Intern — Blockchain & Healthcare Security",
      organization: "National Institute of Technology (NIT) Jamshedpur",
      type: "Internship",
      duration: "June – July 2026",
      location: "Jamshedpur, India",
      overview:
        "Completed a summer research internship in the Department of Computer Science and Engineering under Dr. Dinesh Kumar (Assistant Professor), working on \"Blockchain-based Access Control for Healthcare Applications\".",
      highlights: [
        "Engineered decentralized access control mechanisms using smart contracts to ensure secure, tamper-proof, and transparent sharing of sensitive Electronic Health Records (EHR).",
        "Worked on client-side AES-256-CBC encryption and cryptographic ledger hashing with off-chain IPFS Content Identifiers (CIDs).",
        "Awarded official completion certificate (Ref. No.: NITJSR/CSE/BS/34/2026, issued 08 Aug 2026) with satisfactory performance.",
      ],
      technologies: [
        "Smart Contracts",
        "Hyperledger Fabric",
        "IPFS",
        "AES-256-CBC",
        "Healthcare EHR",
      ],
    },
  ],
  projects: [
    {
      id: "talk-sphere",
      title: "TalkSphere",
      tagline: "AI chat & real-time WebRTC/Socket.io social communication platform.",
      badge: "Real-Time + AI",
      category: "Full-Stack",
      description:
        "Full-stack real-time communication platform engineered with Socket.io event-driven messaging, WebRTC peer-to-peer audio/video streaming (<150ms signaling latency), automated Cloudinary media compression, WaveSurfer.js audio visualization, and a context-aware Google Gemini AI assistant.",
      problem:
        "Early WebRTC calls dropped across symmetric NATs when ICE candidates arrived before the remote SDP description was applied, while synchronous Gemini API calls risked stalling Socket.io event loops during busy group chats.",
      solution:
        "Implemented a per-peer ICE candidate queue that buffers incoming candidates until setRemoteDescription resolves (with STUN/TURN fallback), and isolated Gemini inference inside async worker handlers that stream incremental chunks over dedicated socket rooms.",
      features: [
        "Socket.io event-driven messaging and WebRTC peer-to-peer HD voice/video (<150ms signaling latency)",
        "Context-aware Google Gemini AI assistant with streaming markdown generation and multi-session context retention",
        "Automated Cloudinary rich media sharing and WaveSurfer.js dynamic canvas-based audio note waveforms",
        "Per-peer ICE candidate buffering and decoupled async AI worker handlers for non-blocking chat",
      ],
      architecture: {
        frontend: "React, Tailwind CSS, WaveSurfer.js, WebRTC Peer",
        backend: "Node.js, Express, Socket.io Signaling Event Bus",
        database: "MongoDB, Cloudinary Media Storage",
        authOrMl: "Google Gemini API (Streaming AI), STUN/TURN",
      },
      stack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Socket.io",
        "WebRTC",
        "Cloudinary",
        "Google Gemini API",
        "WaveSurfer.js",
      ],
      githubUrl: "https://github.com/raju95yadav/talk-sphere",
      liveUrl: "https://talk-sphere-pi.vercel.app/",
    },
    {
      id: "glam-beauty",
      title: "Glam-Beauty",
      tagline: "Dual-portal enterprise e-commerce storefront & RBAC admin platform.",
      badge: "Enterprise E-Commerce",
      category: "Full-Stack",
      description:
        "Dual-portal cosmetics e-commerce system featuring a customer storefront and JWT RBAC-protected Super Admin panel. Built with idempotent Razorpay webhook payment verification, MongoDB aggregation pipelines for real-time Recharts sales analytics, and automated low-stock inventory alerts.",
      problem:
        "Concurrent checkout callbacks or webhook retries could double-confirm orders or oversell low-stock SKUs when multiple customers purchased the last item simultaneously.",
      solution:
        "Verified HMAC-SHA256 Razorpay signatures against raw request bodies, enforced a unique razorpayPaymentId idempotency guard on order creation, and executed atomic MongoDB $gte stock decrements inside transactions so inventory never goes negative.",
      features: [
        "Dual-portal architecture separating the customer storefront and JWT RBAC-protected Super Admin panel",
        "Idempotent Razorpay webhook payment verification with HMAC-SHA256 signature validation",
        "MongoDB aggregation pipelines powering live Recharts business & sales analytics dashboards",
        "Automated low-stock inventory alerts and real-time order tracking from placement to delivery",
      ],
      architecture: {
        frontend: "React, Vite, Tailwind CSS, Recharts",
        backend: "Node.js, Express REST API, JWT & RBAC Guards",
        database: "MongoDB Aggregation Pipelines, Cloudinary",
        authOrMl: "Razorpay Webhooks (HMAC-SHA256), Atomic Stock Control",
      },
      stack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Vite",
        "Razorpay",
        "Cloudinary",
        "Recharts",
      ],
      githubUrl: "https://github.com/raju95yadav/beauty-glam",
      liveUrl: "https://beauty-glam-five.vercel.app",
      adminUrl: "https://beauty-admin-pied.vercel.app",
    },
    {
      id: "medledger-ehr",
      title: "MedLedger EHR",
      tagline: "Decentralized smart-contract access control architecture for Healthcare EHR.",
      badge: "NIT JSR Research",
      category: "Blockchain",
      description:
        "Decentralized smart-contract access control architecture for Electronic Health Records (EHR), developed during my NIT Jamshedpur CSE Summer Internship. Combines client-side AES-256-CBC encryption with off-chain IPFS Content Identifiers (CIDs) and on-chain Hyperledger Fabric multi-clearance permission policies.",
      problem:
        "Storing raw medical scans or PDFs directly on a distributed ledger creates irreversible privacy leaks (HIPAA/GDPR risk) and degrades peer consensus throughput as payload sizes grow.",
      solution:
        "Encrypted every EHR artifact in the browser using AES-256-CBC before pinning the ciphertext to IPFS. Only the immutable IPFS CID, SHA-256 integrity hash, and patient-defined clearance policy are committed to Hyperledger Fabric chaincode.",
      features: [
        "Zero on-chain PHI exposure via client-side AES-256-CBC file encryption before upload",
        "Off-chain encrypted artifact storage pinned to IPFS using immutable Content Identifiers (CIDs)",
        "Hyperledger Fabric chaincode enforcing multi-clearance role-based grant & verification policies",
        "SHA-256 integrity verification ensuring tamper-proof, auditable EHR sharing",
      ],
      architecture: {
        frontend: "Patient / Doctor Client (AES-256-CBC Encryption)",
        backend: "Hyperledger Fabric Chaincode (Smart-Contract ACL)",
        database: "IPFS Off-Chain Storage (CID + SHA-256 Hash)",
        authOrMl: "Multi-Clearance Access Control Policies",
      },
      stack: [
        "Smart Contracts",
        "Hyperledger Fabric",
        "IPFS",
        "AES-256-CBC",
        "Access Control",
        "Healthcare EHR",
      ],
    },
  ],
  achievements: [
    {
      id: "nit-jsr-internship-2026",
      title: "Summer Research Internship — Blockchain & Healthcare Security",
      issuer: "National Institute of Technology (NIT) Jamshedpur • Dept. of CSE",
      year: "Aug 2026",
      description:
        "Completed Summer Internship (1 June – 31 July 2026) under Dr. Dinesh Kumar on \"Blockchain-based Access Control for Healthcare Applications\". Official certificate Ref. No.: NITJSR/CSE/BS/34/2026.",
      credentialPath: "/certificates/nit-internship-2026.pdf",
    },
  ],
  education: {
    institution:
      "Guru Ghasidas Vishwavidyalaya (GGV, Central University, NAAC A++ Grade), Bilaspur (C.G.), India",
    degree: "B.Tech in Computer Science & Engineering",
    duration: "Oct 2023 – May 2027",
    cgpa: "7.68 / 10 (Sem VI SGPA: 7.80)",
    coursework: [
      "MERN Stack Development",
      "Real-Time WebRTC & Socket.io",
      "REST APIs & JWT RBAC",
      "Blockchain & Smart Contracts",
      "DBMS & SQL",
    ],
  },
  profiles: [
    {
      platform: "GitHub",
      url: "https://github.com/raju95yadav",
      handle: "@raju95yadav",
      stat: "Source code & full-stack MERN repositories",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/raju-kumar27",
      handle: "Raju Kumar",
      stat: "Experience, network & updates",
    },
  ],
  contact: {
    heading: "Let's work together",
    subheading:
      "I'm open to Full-Stack and Frontend engineering roles, project collaborations, and impactful web systems. Reach out directly or send a message below!",
    email: "rajuyadavsky489@gmail.com",
    phone: "+91 9576207053",
    location: "Bilaspur (C.G.), India",
  },
} satisfies PortfolioData;
