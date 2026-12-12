import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Braces,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import {
  SiC,
  SiCloudinary,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiRazorpay,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiVercel,
  SiVite,
  SiWebrtc,
} from "react-icons/si";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { PORTFOLIO_LINKS, PORTFOLIO_MEDIA } from "../data/mediaAndLinks";
import type { AchievementItem, ProjectItem } from "../types/portfolio";
import { AstrolabeClock } from "../components/AstrolabeClock";
import { CodingProfiles } from "../components/CodingProfiles";
import { ProjectModal } from "../components/ProjectModal";
import { SectionHeader } from "../components/SectionHeader";
import { SkillBadge } from "../components/SkillBadge";
import { SpotlightCard } from "../components/SpotlightCard";

type ProjectFilter = "All" | "Full-Stack" | "Blockchain";
type CredentialCategory = "All" | "Hackathons" | "Certifications" | "Skill Badges";

const skillIcons: Record<string, ReactNode> = {
  "JavaScript (ES6+)": <SiJavascript color="#f7df1e" />,
  Java: <SiOpenjdk color="#f89820" />,
  C: <SiC color="#659ad2" />,
  SQL: <Database size={14} color="#38bdf8" />,
  "React.js": <SiReact color="#61dafb" />,
  "Next.js": <SiNextdotjs color="#ffffff" />,
  "Tailwind CSS": <SiTailwindcss color="#38bdf8" />,
  Vite: <SiVite color="#646cff" />,
  "Socket.io": <SiSocketdotio color="#34d399" />,
  WebRTC: <SiWebrtc color="#38bdf8" />,
  Recharts: <BarChart3 size={14} color="#10b981" />,
  "WaveSurfer.js": <Activity size={14} color="#818cf8" />,
  "Node.js": <SiNodedotjs color="#5fa04e" />,
  "Express.js": <SiExpress color="#e2e8f0" />,
  MongoDB: <SiMongodb color="#47a248" />,
  "RESTful APIs": <Webhook size={14} color="#81e7c2" />,
  "JWT Authentication": <ShieldCheck size={14} color="#34d399" />,
  "MongoDB Atlas": <SiMongodb color="#47a248" />,
  "Google Gemini API": <SiGooglegemini color="#8e75ff" />,
  Cloudinary: <SiCloudinary color="#3448c5" />,
  Razorpay: <SiRazorpay color="#3395ff" />,
  Firebase: <SiFirebase color="#ffca28" />,
  Vercel: <SiVercel color="#ffffff" />,
  "Hyperledger Fabric": <Boxes size={14} color="#38bdf8" />,
  "Smart Contracts": <Code2 size={14} color="#81e7c2" />,
  IPFS: <Globe size={14} color="#65c2cb" />,
  "AES-256-CBC": <Lock size={14} color="#f59e0b" />,
  Git: <SiGit color="#f05032" />,
  GitHub: <SiGithub color="#ffffff" />,
  Postman: <SiPostman color="#ff6c37" />,
  "VS Code": <Terminal size={14} color="#38bdf8" />,
};

function SkillCategoryIcon({ category }: { category: string }) {
  if (category.includes("AI")) return <Sparkles aria-hidden="true" />;
  if (category.includes("Backend")) return <Server aria-hidden="true" />;
  if (category.includes("Blockchain")) return <ShieldCheck aria-hidden="true" />;
  if (category.includes("Frontend")) return <Layers aria-hidden="true" />;
  if (category.includes("Tools")) return <Wrench aria-hidden="true" />;
  return <Braces aria-hidden="true" />;
}

const SERVICE_OPTIONS = [
  "Full-Stack MERN Application",
  "Real-Time WebRTC & Socket.io System",
  "E-Commerce & Razorpay Integration",
  "AI / Gemini API Integration",
];

const COMPANY_CAPABILITIES = [
  {
    number: "01",
    icon: Layers,
    title: "Full-Stack MERN Applications",
    description:
      "End-to-end React/Next.js + Node.js/Express architectures, JWT role-based access control, and MongoDB aggregation pipelines.",
    tags: ["React.js", "Next.js", "Node.js", "MongoDB"],
  },
  {
    number: "02",
    icon: Server,
    title: "Real-Time P2P & AI Systems",
    description:
      "Low-latency WebRTC audio/video calling, Socket.io event-driven messaging, WaveSurfer.js waveforms, and streaming Gemini AI assistants.",
    tags: ["Socket.io", "WebRTC", "WaveSurfer.js", "Google Gemini API"],
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Enterprise E-Commerce & Analytics",
    description:
      "Dual-portal storefronts and Super Admin dashboards with idempotent Razorpay webhooks, Cloudinary media, and Recharts analytics.",
    tags: ["Razorpay", "JWT RBAC", "Cloudinary", "Recharts"],
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Blockchain & Access Control",
    description:
      "Decentralized smart-contract access control combining client-side AES-256-CBC encryption, IPFS CIDs, and Hyperledger Fabric policies.",
    tags: ["Hyperledger Fabric", "Smart Contracts", "IPFS", "AES-256-CBC"],
  },
];

const EDUCATION_HISTORY = [
  {
    duration: "Oct 2023 – May 2027",
    degree: "B.Tech in Computer Science & Engineering",
    institution:
      "Guru Ghasidas Vishwavidyalaya (GGV, Central University, NAAC A++ Grade), Bilaspur (C.G.)",
    score: "CGPA: 7.68 / 10 (After Sem VI) • Sem VI SGPA: 7.80",
    highlights: [
      "MERN Stack Development",
      "Real-Time WebRTC & Socket.io",
      "REST APIs & JWT RBAC",
      "Blockchain & Access Control",
      "DBMS & SQL",
    ],
  },
];

const MONTHS: Record<string, number> = {
  january: 1,
  jan: 1,
  february: 2,
  feb: 2,
  march: 3,
  mar: 3,
  april: 4,
  apr: 4,
  may: 5,
  june: 6,
  jun: 6,
  july: 7,
  jul: 7,
  august: 8,
  aug: 8,
  september: 9,
  sept: 9,
  sep: 9,
  october: 10,
  oct: 10,
  november: 11,
  nov: 11,
  december: 12,
  dec: 12,
};

function parseDurationScore(duration: string): number {
  const yearMatch = duration.match(/\d{4}/g);
  const year = yearMatch ? Math.max(...yearMatch.map(Number)) : 0;
  const lower = duration.toLowerCase();
  let month = 0;
  for (const [name, num] of Object.entries(MONTHS)) {
    if (lower.includes(name)) {
      month = Math.max(month, num);
    }
  }
  return year * 100 + month;
}

function getCompanyMonogram(org: string): string {
  const clean = org.replace(/\(.*?\)/g, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

function classifyAchievement(item: AchievementItem): Exclude<CredentialCategory, "All"> {
  const text = `${item.title} ${item.issuer} ${item.description}`.toLowerCase();
  if (text.includes("hackathon") || text.includes("finalist")) return "Hackathons";
  if (text.includes("badge") || text.includes("dsa") || text.includes("5-star") || text.includes("study jams")) {
    return "Skill Badges";
  }
  return "Certifications";
}

interface HomePageProps {
  onOpenResume: () => void;
}

export function HomePage({ onOpenResume }: HomePageProps) {
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  /* Coverflow Credentials State */
  const [credCategory, setCredCategory] = useState<CredentialCategory>("All");
  const [activeCredIndex, setActiveCredIndex] = useState(0);
  const [inspectCred, setInspectCred] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!inspectCred) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setInspectCred(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectCred]);

  /* Interactive "Let's Connect" Modal Form State */
  const [connectOpen, setConnectOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [customNeed, setCustomNeed] = useState("");
  const [helpDetails, setHelpDetails] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientWhatsapp, setClientWhatsapp] = useState("");
  const [trustedWork, setTrustedWork] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);

  /* About CGPA Count-Up, Experience Scroll Progress & Services Scroll-Reveal */
  const [cgpaValue, setCgpaValue] = useState(0);
  const [expProgress, setExpProgress] = useState(0);
  const [servicesVisible, setServicesVisible] = useState(false);
  const aboutMetricsRef = useRef<HTMLDivElement>(null);
  const expRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleExpScroll = () => {
      const el = expRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight * 0.4;
      if (total <= 0) {
        setExpProgress(1);
        return;
      }
      const passed = window.innerHeight * 0.55 - rect.top;
      setExpProgress(Math.max(0, Math.min(1, passed / total)));
    };
    handleExpScroll();
    window.addEventListener("scroll", handleExpScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleExpScroll);
  }, []);

  useEffect(() => {
    const el = aboutMetricsRef.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCgpaValue(7.68 * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const el = servicesRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setServicesVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { hero, about, skills, experience, projects, achievements, profiles, contact } =
    PORTFOLIO_DATA;

  const filteredProjects: ProjectItem[] =
    activeFilter === "All"
      ? (projects as ProjectItem[])
      : (projects as ProjectItem[]).filter((project) => project.category === activeFilter);

  const sortedExperience = useMemo(
    () =>
      [...experience].sort(
        (a, b) => parseDurationScore(b.duration) - parseDurationScore(a.duration),
      ),
    [experience],
  );

  const classifiedAchievements = useMemo(
    () =>
      (achievements as AchievementItem[]).map((item) => ({
        ...item,
        badgeType: classifyAchievement(item),
      })),
    [achievements],
  );

  const categoryCounts = useMemo(
    () => ({
      All: classifiedAchievements.length,
      Hackathons: classifiedAchievements.filter((a) => a.badgeType === "Hackathons").length,
      Certifications: classifiedAchievements.filter((a) => a.badgeType === "Certifications").length,
      "Skill Badges": classifiedAchievements.filter((a) => a.badgeType === "Skill Badges").length,
    }),
    [classifiedAchievements],
  );

  const visibleCredentials = useMemo(
    () =>
      credCategory === "All"
        ? classifiedAchievements
        : classifiedAchievements.filter((item) => item.badgeType === credCategory),
    [classifiedAchievements, credCategory],
  );

  const safeCredIndex =
    visibleCredentials.length > 0
      ? Math.min(activeCredIndex, visibleCredentials.length - 1)
      : 0;
  const activeCred = visibleCredentials[safeCredIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (inspectCred || connectOpen || selectedProject) {
        if (e.key === "Escape") setInspectCred(null);
        return;
      }
      if (visibleCredentials.length <= 1) return;
      if (e.key === "ArrowLeft") {
        setActiveCredIndex((prev) => (prev - 1 + visibleCredentials.length) % visibleCredentials.length);
      } else if (e.key === "ArrowRight") {
        setActiveCredIndex((prev) => (prev + 1) % visibleCredentials.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [visibleCredentials.length, inspectCred, connectOpen, selectedProject]);

  useEffect(() => {
    if (!connectOpen) return;
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConnectOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [connectOpen]);

  const handleCardPointerMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleConnectSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitNotice(null);

    const finalNeed = customNeed.trim()
      ? `${selectedService} (${customNeed.trim()})`
      : selectedService;

    const summaryText = [
      `Hi Raju, I would like to work with you.`,
      `• Name: ${clientName}`,
      `• Looking for: ${finalNeed}`,
      `• How you can help: ${helpDetails}`,
      `• Client WhatsApp: ${clientWhatsapp}`,
      `• Client Email: ${clientEmail}`,
      `• Commitment: ${trustedWork ? "Ready to begin with full trust" : "Initial discussion"}`,
    ].join("\n");

    const cleanOwnerPhone = contact.phone.replace(/[^\d]/g, "");
    const fallbackWhatsappUrl = `https://wa.me/${cleanOwnerPhone}?text=${encodeURIComponent(
      summaryText,
    )}`;

    let emailDelivered = false;
    let whatsappUrl = fallbackWhatsappUrl;

    try {
      const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
      if (web3Key) {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Portfolio Inquiry from ${clientName} — ${finalNeed}`,
            from_name: clientName,
            email: clientEmail,
            message: summaryText,
          }),
        });
        if (w3Res.ok) emailDelivered = true;
      }

      if (!emailDelivered) {
        const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
        const response = await fetch(`${API_BASE}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientName,
            clientEmail,
            clientWhatsapp,
            selectedService,
            customNeed,
            helpDetails,
            trustedWork,
          }),
        });
        const result = await response.json();
        if (result.whatsappUrl) whatsappUrl = result.whatsappUrl;
        if (response.ok) emailDelivered = true;
      }
    } catch {
      // Fallback handled below
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (emailDelivered) {
      setSubmitNotice(
        `Instant alert sent to ${contact.email} and WhatsApp opened for ${contact.phone}!`,
      );
    } else {
      const mailSubject = encodeURIComponent(`New Project / Hiring Inquiry from ${clientName}`);
      const mailBody = encodeURIComponent(summaryText);
      window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
      setSubmitNotice(
        `WhatsApp opened for ${contact.phone} and Email client launched for ${contact.email}.`,
      );
    }

    setIsSubmitting(false);
  };

  return (
    <main>
      {/* 1. HERO SECTION — 12-Col Asymmetric Split + Chronograph Dial */}
      <section id="home" className="hero-section">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-left hero-editorial">
            <p className="font-mono text-xs tracking-[0.25em] text-red-500 uppercase mb-3">
              {hero.greeting}
            </p>
            <h1 className="hero-section__name text-left">{hero.name}</h1>
            <p className="hero-role-bar font-mono text-xs sm:text-sm tracking-[0.14em] text-slate-400 uppercase mt-2 mb-4">
              FULL-STACK MERN DEVELOPER <span className="text-red-500 font-bold mx-1.5">|</span> REAL-TIME &amp; AI SYSTEMS
            </p>
            <h2 className="hero-section__headline text-left">{hero.headline}</h2>
            <p className="hero-section__intro-left">{hero.intro}</p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-red-800 to-red-600 border border-red-400/30 shadow-[0_0_25px_rgba(220,38,38,0.3)] hover:shadow-[0_0_32px_rgba(220,38,38,0.5)] transition-all"
              >
                View my projects <ArrowDownRight aria-hidden="true" size={17} />
              </a>
              <button
                type="button"
                className="hero-icon-link"
                aria-label="View resume"
                title="View Resume (In-Page)"
                onClick={onOpenResume}
              >
                <Download aria-hidden="true" size={19} />
              </button>
              <a
                href="#contact"
                className="hero-icon-link"
                aria-label="Let's connect"
                title="Let's Connect"
              >
                <Mail aria-hidden="true" size={19} />
              </a>
              <CodingProfiles profiles={profiles} />
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center overflow-visible">
            <AstrolabeClock />
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="section about-section">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / ABOUT"
            title="Full-Stack & Backend Systems"
          />
          <div className="about-card">
            <div className="about-card__left">
              <div className="about-card__paragraphs">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="about-section__paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="about-focus-cards">
                <SpotlightCard className="p-4">
                  <div className="flex flex-col gap-1">
                    <span className="about-focus-card__title">Full-Stack MERN &amp; Real-Time</span>
                    <span className="about-focus-card__desc">React, Node.js, WebRTC &amp; Socket.io</span>
                  </div>
                </SpotlightCard>
                <SpotlightCard className="p-4">
                  <div className="flex flex-col gap-1">
                    <span className="about-focus-card__title">NIT Jamshedpur Intern &apos;26</span>
                    <span className="about-focus-card__desc">Blockchain Access Control for EHR</span>
                  </div>
                </SpotlightCard>
              </div>
            </div>
            <div className="about-card__metrics" ref={aboutMetricsRef}>
              <SpotlightCard className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="metric-box__value">{cgpaValue.toFixed(2)}</span>
                  <span className="metric-box__label">CGPA (After Sem VI)</span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="metric-box__value">7.80</span>
                  <span className="metric-box__label">Sem VI SGPA</span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="metric-box__value">2027</span>
                  <span className="metric-box__label">B.Tech CSE @ GGV</span>
                </div>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="metric-box__value">NIT JSR</span>
                  <span className="metric-box__label">Summer Intern &apos;26</span>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SKILLS */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / TECHNICAL STACK"
            title="Languages, Frameworks & Core CS"
          />
          <div className="skills-grid">
            {skills.map((group, idx) => (
              <SpotlightCard key={group.category} className="skill-card-wrap">
                <article className="skill-card-inner">
                  <header className="skill-card__header">
                    <span className="skill-card__icon">
                      <SkillCategoryIcon category={group.category} />
                    </span>
                    <div>
                      <span className="skill-card__number">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="skill-card__title">{group.category}</h3>
                    </div>
                  </header>
                  <ul className="skill-card__list">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <SkillBadge icon={skillIcons[skill] ?? <Code2 size={14} />} label={skill} />
                      </li>
                    ))}
                  </ul>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CENTERED ALTERNATING CONNECTING-WIRE EXPERIENCE TIMELINE */}
      <section id="experience" ref={expRef} className="section experience-section pb-12">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / EXPERIENCE"
            title="Engineering Experience"
          />

          <div className="alt-timeline pb-6">
            <div className="alt-timeline__line" aria-hidden="true">
              <div
                className="alt-timeline__progress"
                style={{ height: `${Math.round(expProgress * 100)}%` }}
              />
            </div>
            {sortedExperience.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`alt-timeline__row ${
                    isLeft ? "alt-timeline__row--left" : "alt-timeline__row--right"
                  }`}
                >
                  <div className="alt-timeline__card-slot">
                    <article
                      className="experience-card experience-card--glow"
                      onMouseMove={handleCardPointerMove}
                    >
                      <header className="experience-card__header">
                        <div>
                          <span className="experience-card__type">{item.type}</span>
                          <h3 className="experience-card__title">{item.title}</h3>
                          <p className="experience-card__org">{item.organization}</p>
                        </div>
                        <span className="experience-card__duration experience-card__duration--mobile">
                          {item.duration}
                        </span>
                      </header>
                      <p className="experience-card__overview">{item.overview}</p>
                      <ul className="experience-card__highlights">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      <ul className="experience-card__tech" aria-label="Technologies used">
                        {item.technologies.map((technology) => (
                          <li key={technology} className="skill-tag skill-tag--small">
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>

                  <div className="alt-timeline__node" aria-hidden="true">
                    <span>{getCompanyMonogram(item.organization)}</span>
                  </div>

                  <div className="alt-timeline__date-slot">
                    <span className="alt-timeline__date-pill">{item.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / PROJECTS"
            title="Shipped Projects"
          />
          <div className="project-filters" aria-label="Filter projects by category">
            {(["All", "Full-Stack", "Blockchain"] as ProjectFilter[]).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeFilter === category}
                className={`filter-btn ${activeFilter === category ? "filter-btn--active" : ""}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
                <span>
                  {category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const previewImg = PORTFOLIO_MEDIA.projects[project.id];
              const linkEntry = PORTFOLIO_LINKS.projects[project.id];
              const liveUrl = linkEntry?.live || project.liveUrl;
              const githubUrl = linkEntry?.github || project.githubUrl;
              const adminUrl = linkEntry?.admin || project.adminUrl;
              const domainLabel =
                project.id === "talk-sphere"
                  ? "talk-sphere-pi.vercel.app"
                  : project.id === "glam-beauty"
                    ? "beauty-glam-five.vercel.app"
                    : "nitjsr-medledger.research";

              return (
                <article
                  key={project.id}
                  className="project-case-card group"
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${project.title} architectural case study`}
                  onClick={() =>
                    setSelectedProject({
                      project: { ...project, liveUrl, githubUrl, adminUrl },
                      index: idx,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject({
                        project: { ...project, liveUrl, githubUrl, adminUrl },
                        index: idx,
                      });
                    }
                  }}
                >
                  {/* macOS-style Dark Window Frame */}
                  <div className="project-window-bar h-7 px-3 flex items-center justify-between border-b border-white/[0.08] bg-[#060911]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-slate-400">
                      {domainLabel}
                    </span>
                    <span className="w-8" />
                  </div>

                  <div className="project-case-card__preview aspect-[16/10]">
                    {previewImg ? (
                      <img
                        src={previewImg}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="project-case-card__fallback">{project.title}</div>
                    )}

                    {project.id === "medledger-ehr" && (
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold tracking-wider bg-red-600/90 text-white border border-red-400/40 shadow-md">
                        NIT JSR &apos;26 RESEARCH
                      </span>
                    )}

                    <div className="project-case-card__hover-cta">
                      {liveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-study-live-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          VIEW LIVE <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="case-study-live-btn">
                          VIEW CASE STUDY <ArrowUpRight size={14} />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="project-case-card__body">
                    <div className="project-case-card__title-row">
                      <h3 className="project-case-card__title">{project.title}</h3>
                      <div className="project-case-card__icon-links">
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-circle-btn"
                            aria-label={`${project.title} Live Demo`}
                            title="Live Demo"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Globe size={16} />
                          </a>
                        )}
                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-circle-btn"
                            aria-label={`${project.title} GitHub`}
                            title="GitHub Repository"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <SiGithub size={16} />
                          </a>
                        )}
                        {!liveUrl && !githubUrl && (
                          <span className="project-circle-btn" title="View Case Study">
                            <ArrowUpRight size={16} />
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="project-case-card__desc">{project.description}</p>

                    <ul className="project-card__stack">
                      {project.stack.map((tech) => (
                        <li key={tech} className="skill-tag skill-tag--small">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <ProjectModal
        project={selectedProject?.project ?? null}
        projectIndex={selectedProject?.index ?? 0}
        onClose={() => setSelectedProject(null)}
      />

      {/* 6. INTERACTIVE 3D COVERFLOW CREDENTIALS DECK */}
      <section id="achievements" className="section achievements-section">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / CREDENTIALS"
            title="Certifications & Hackathons"
          />

          <div className="cred-tabs" role="tablist" aria-label="Filter credentials">
            {(["All", "Hackathons", "Certifications", "Skill Badges"] as CredentialCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={credCategory === cat}
                  className={`filter-btn ${credCategory === cat ? "filter-btn--active" : ""}`}
                  onClick={() => {
                    setCredCategory(cat);
                    setActiveCredIndex(0);
                  }}
                >
                  {cat}
                  <span>{String(categoryCounts[cat]).padStart(2, "0")}</span>
                </button>
              ),
            )}
          </div>

          {activeCred && (
            <div className="coverflow-shell">
              <div className="coverflow-shell__topbar">
                <span />
                <span className="coverflow-shell__counter">
                  {String(safeCredIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleCredentials.length).padStart(2, "0")}
                </span>
              </div>

              <div className="coverflow-stage">
                {visibleCredentials.map((item, idx) => {
                  const offset = idx - safeCredIndex;
                  const absOffset = Math.abs(offset);
                  if (absOffset > 2) return null;

                  const positionClass =
                    offset === 0
                      ? "coverflow-card--center"
                      : offset === -1
                        ? "coverflow-card--left-1"
                        : offset === 1
                          ? "coverflow-card--right-1"
                          : offset < -1
                            ? "coverflow-card--left-2"
                            : "coverflow-card--right-2";

                  return (
                    <article
                      key={item.id}
                      className={`coverflow-card ${positionClass}`}
                      onClick={() => {
                        if (offset === 0) setInspectCred(item);
                        else setActiveCredIndex(idx);
                      }}
                    >
                      <div className="coverflow-card__header">
                        <span className="coverflow-card__issuer-pill">{item.issuer}</span>
                        <span className="coverflow-card__year">{item.year}</span>
                      </div>
                      <div className="coverflow-card__body">
                        <Award size={26} className="coverflow-card__award-icon" />
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                      </div>
                      <div className="coverflow-card__footer-badge">
                        <CheckCircle2 size={13} />
                        <span>{item.badgeType}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Active Card Metadata Bar */}
              <div className="coverflow-meta">
                <div className="coverflow-meta__info">
                  <div className="coverflow-meta__badges">
                    <span className="coverflow-meta__type">{activeCred.badgeType}</span>
                    <span className="coverflow-meta__date">{activeCred.year}</span>
                    <span className="coverflow-meta__verified">Verified credential</span>
                  </div>
                  <h3 className="coverflow-meta__title">{activeCred.title}</h3>
                  <p className="coverflow-meta__issuer">{activeCred.issuer}</p>
                </div>

                <div className="coverflow-meta__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--small"
                    onClick={() => setInspectCred(activeCred)}
                  >
                    <ZoomIn size={14} /> Inspect
                  </button>
                  {activeCred.credentialPath && (
                    <button
                      type="button"
                      className="btn btn--primary btn--small"
                      onClick={() => setInspectCred(activeCred)}
                    >
                      View Certificate <ExternalLink size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom Thumbnail Strip + Prev/Next */}
              <div className="coverflow-controls">
                <div className="coverflow-thumbs" role="listbox" aria-label="Credential thumbnails">
                  {visibleCredentials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`coverflow-thumb ${
                        idx === safeCredIndex ? "coverflow-thumb--active" : ""
                      }`}
                      title={item.title}
                      onClick={() => setActiveCredIndex(idx)}
                    >
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>

                <div className="coverflow-arrows">
                  <button
                    type="button"
                    className="header-icon-btn"
                    aria-label="Previous credential"
                    onClick={() =>
                      setActiveCredIndex(
                        (safeCredIndex - 1 + visibleCredentials.length) % visibleCredentials.length,
                      )
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="header-icon-btn"
                    aria-label="Next credential"
                    onClick={() =>
                      setActiveCredIndex((safeCredIndex + 1) % visibleCredentials.length)
                    }
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lightbox Inspect Modal — Opens Certificate Inside Website */}
        {inspectCred &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              className="connect-modal-backdrop"
              role="presentation"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setInspectCred(null);
              }}
            >
              <div
                className="connect-modal inspect-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="inspect-cred-title"
              >
                <div className="connect-modal__header">
                  <div>
                    <p className="eyebrow">
                      {inspectCred.issuer} · REF #{inspectCred.id.toUpperCase()}
                    </p>
                    <h3 id="inspect-cred-title">{inspectCred.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn"
                    aria-label="Close inspection modal"
                    onClick={() => setInspectCred(null)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="inspect-modal__body">
                  <div className="inspect-modal__card">
                    <div className="inspect-modal__meta-row">
                      <span className="inspect-modal__year">Issued: {inspectCred.year}</span>
                      <span className="inspect-modal__ref">Credential ID: {inspectCred.id}</span>
                    </div>
                    <p className="inspect-modal__desc">{inspectCred.description}</p>
                    {inspectCred.credentialPath && (
                      <div className="inspect-modal__viewer">
                        {/\.(png|jpe?g|webp|gif|svg)$/i.test(inspectCred.credentialPath) ? (
                          <img
                            src={inspectCred.credentialPath}
                            alt={inspectCred.title}
                            loading="lazy"
                          />
                        ) : (
                          <iframe
                            title={inspectCred.title}
                            src={`${inspectCred.credentialPath}#view=FitH&toolbar=0&navpanes=0`}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="inspect-modal__actions">
                  <span className="cert-scroll-card__verified">
                    <CheckCircle2 size={15} /> Verified Credential
                  </span>
                  {inspectCred.credentialPath && (
                    <div className="inspect-modal__cta-group">
                      <a
                        href={inspectCred.credentialPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--small"
                      >
                        Open Full View <ExternalLink size={14} />
                      </a>
                      <a
                        href={inspectCred.credentialPath}
                        download
                        className="btn btn--primary btn--small"
                      >
                        <Download size={14} /> Download
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>,
            document.body,
          )}
      </section>

      {/* 7. EDUCATION */}
      <section id="education" className="section education-section">
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / EDUCATION"
            title="Education"
          />
          <div className="education-grid">
            {EDUCATION_HISTORY.map((edu) => (
              <article key={edu.degree} className="education-card">
                <div className="education-card__top">
                  <span className="education-card__icon">
                    <GraduationCap size={18} />
                  </span>
                  <span className="education-card__duration">{edu.duration}</span>
                </div>
                <h3 className="education-card__degree">{edu.degree}</h3>
                <p className="education-card__institution">{edu.institution}</p>
                <p className="education-card__cgpa">{edu.score}</p>
                <div className="education-card__coursework">
                  <ul>
                    {edu.highlights.map((course) => (
                      <li key={course} className="skill-tag skill-tag--small">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CORE ENGINEERING CAPABILITIES */}
      <section
        id="services"
        ref={servicesRef}
        className={`section services-section ${servicesVisible ? "services-section--visible" : ""}`}
      >
        <div className="container">
          <SectionHeader
            eyebrow="PORTFOLIO / CAPABILITIES"
            title="What I Build"
          />
          <div className="services-grid">
            {COMPANY_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <SpotlightCard
                  key={cap.number}
                  className={`service-card-wrap service-card--reveal`}
                >
                  <article
                    className="service-card-inner"
                    style={{ transitionDelay: `${idx * 90}ms` }}
                  >
                    <div className="service-card__top">
                      <span className="skill-card__icon">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="skill-card__number">{cap.number}</span>
                    </div>
                    <h3 className="service-card__title">{cap.title}</h3>
                    <p className="service-card__desc">{cap.description}</p>
                    <ul className="service-card__tags">
                      {cap.tags.map((tag) => (
                        <li key={tag} className="skill-tag skill-tag--small">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="section contact-section">
        <div className="container contact-dynamic-box">
          <div className="contact-dynamic-box__left">
            <p className="eyebrow">PORTFOLIO / INITIATE COLLABORATION</p>
            <h2 className="contact-dynamic-box__heading">Let’s build something together.</h2>
            <p className="contact-dynamic-box__highlight">
              <strong>
                Open to Full-Stack and Frontend engineering roles, project collaborations, and
                impactful MERN systems. Let&apos;s build and ship reliable software.
              </strong>
            </p>
          </div>

          <div className="contact-dynamic-box__right">
            <ul className="contact-info__list">
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <span>Email</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <span>Phone / WhatsApp</span>
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <span>Location</span>
                  <p>{contact.location}</p>
                </div>
              </li>
            </ul>

            <button
              type="button"
              className="btn btn--primary contact-connect-btn"
              onClick={() => {
                setConnectOpen(true);
                setSubmitNotice(null);
              }}
            >
              <span>Let’s Connect</span>
              <Link2 size={17} />
            </button>
          </div>
        </div>

        {/* Interactive Collaboration Form Modal via React Portal */}
        {connectOpen &&
          createPortal(
            <div
              className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="connect-modal-title"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setConnectOpen(false);
              }}
            >
              <div className="connect-modal relative w-full max-w-lg max-h-[90dvh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-[#0B0F19] border border-white/15 overflow-hidden !p-0">
                <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 bg-[#0B0F19]/95 backdrop-blur-md border-b border-white/10">
                  <div>
                    <p className="eyebrow">DIRECT PROJECT &amp; HIRING INQUIRY</p>
                    <h3 id="connect-modal-title" className="text-lg font-semibold text-white m-0">
                      Let&apos;s start a conversation
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-red-600/30 border border-white/15 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    aria-label="Close modal"
                    onClick={() => setConnectOpen(false)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <form
                  className="connect-modal__form flex-1 overflow-y-auto overscroll-contain px-5 py-5 pb-8 space-y-4"
                  onSubmit={handleConnectSubmit}
                >
                  <div className="form-group">
                    <label>1. What do you want from me?</label>
                    <div className="choice-chips">
                      {SERVICE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          className={`choice-chip ${
                            selectedService === option ? "choice-chip--active" : ""
                          }`}
                          onClick={() => setSelectedService(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={customNeed}
                      onChange={(e) => setCustomNeed(e.target.value)}
                      placeholder="Or type your specific requirement..."
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="help-details">2. How can I help you?</label>
                    <textarea
                      id="help-details"
                      rows={3}
                      required
                      value={helpDetails}
                      onChange={(e) => setHelpDetails(e.target.value)}
                      placeholder="Briefly describe your project goals, timeline, or open role..."
                    />
                  </div>

                  <div className="connect-modal__grid-2">
                    <div className="form-group">
                      <label htmlFor="client-name">Your Name</label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="client-whatsapp">Your WhatsApp Number</label>
                      <input
                        id="client-whatsapp"
                        type="tel"
                        required
                        value={clientWhatsapp}
                        onChange={(e) => setClientWhatsapp(e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="client-email">Your Email Address</label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>

                  <label className="trust-checkbox">
                    <input
                      type="checkbox"
                      checked={trustedWork}
                      onChange={(e) => setTrustedWork(e.target.checked)}
                    />
                    <span>3. Let’s begin the work with full trust &amp; transparent communication.</span>
                  </label>

                  <button type="submit" className="btn btn--primary w-full justify-center" disabled={isSubmitting}>
                    <span>{isSubmitting ? "Sending..." : "Send to WhatsApp & Email"}</span>
                    <Send size={16} />
                  </button>

                  {submitNotice && (
                    <p className="contact-form__feedback" role="status">
                      {submitNotice}
                    </p>
                  )}
                </form>
              </div>
            </div>,
            document.body,
          )}
      </section>
    </main>
  );
}
