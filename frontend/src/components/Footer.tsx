import { ArrowUp, FileDown, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { PORTFOLIO_LINKS } from "../data/mediaAndLinks";

interface FooterProps {
  email: string;
  onOpenResume: () => void;
}

const footerNav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Footer({ email, onOpenResume }: FooterProps) {
  return (
    <footer
      className="site-footer"
      style={{
        width: "100%",
        paddingTop: "1.25rem",
        paddingBottom: "1.25rem",
        minHeight: "auto",
      }}
    >
      <div
        className="container mx-auto flex flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between"
        style={{ maxWidth: "1200px" }}
      >
        {/* Left: Brand & Role */}
        <div
          className="flex flex-col items-start text-left"
          style={{ flexShrink: 0 }}
        >
          <a
            href="#home"
            className="site-footer__brand inline-flex items-center text-lg font-bold"
            style={{ whiteSpace: "nowrap" }}
          >
            <span style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}>
              Raju Kumar
            </span>
          </a>
          <p
            className="site-footer__role text-sm"
            style={{ margin: "2px 0 0 0", lineHeight: 1.4 }}
          >
            Full-Stack MERN Developer · Real-Time &amp; AI Systems
          </p>
        </div>

        {/* Right: Perfectly Symmetric 2-Row Block */}
        <div className="flex w-full flex-col gap-3 md:w-auto">
          {/* Row 1: w-full + justify-between se About (left) aur Contact (right) neeche wale pills se exact match karenge */}
          <nav
            className="site-footer__nav flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-2"
            aria-label="Footer navigation"
          >
            {footerNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{ whiteSpace: "nowrap" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Row 2: Social Pills + Up Arrow Button */}
          <div className="flex flex-wrap items-center gap-2.5">
            <ul
              className="site-footer__links flex flex-wrap items-center gap-2"
              style={{ listStyle: "none", padding: 0, margin: 0 }}
            >
              <li>
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                >
                  <SiGithub aria-hidden="true" size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                >
                  <FaLinkedin aria-hidden="true" size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} title="Email">
                  <Mail aria-hidden="true" size={14} /> Email
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer__pill-btn"
                  onClick={onOpenResume}
                  title="View Resume"
                >
                  <FileDown aria-hidden="true" size={14} /> Resume
                </button>
              </li>
            </ul>

            <a
              href="#home"
              className="site-footer__top-btn inline-flex items-center justify-center rounded-full border border-white/15 p-2 transition hover:border-white/40"
              title="Back to top"
              aria-label="Back to top"
              style={{ width: "34px", height: "34px", flexShrink: 0 }}
            >
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}