import { ArrowUp, FileDown, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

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
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand-col">
          <a href="#home" className="site-footer__brand">
            <span className="site-header__brand-dot" />
            <span>shivam.dev</span>
          </a>
          <p className="site-footer__role">Software Engineer · Full-Stack &amp; AI/ML</p>
          <p className="site-footer__copy">© 2026 Shivam Kumar. All rights reserved.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {footerNav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__right-col">
          <ul className="site-footer__links">
            <li>
              <a
                href="https://github.com/shivamkumar1104"
                target="_blank"
                rel="noreferrer"
                title="GitHub"
              >
                <SiGithub aria-hidden="true" size={14} /> GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/shivam-kumar-563680292"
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
          <a href="#home" className="site-footer__top-btn">
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
