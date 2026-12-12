import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, CheckCircle2, ExternalLink, Layers, Wrench, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "../types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  projectIndex?: number;
  onClose: () => void;
}

export function ProjectModal({ project, projectIndex = 0, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || typeof document === "undefined") return null;

  const architectureDecisions = [
    project.architecture.frontend && {
      label: "Frontend Layer",
      detail: project.architecture.frontend,
    },
    project.architecture.backend && {
      label: "Backend & API Layer",
      detail: project.architecture.backend,
    },
    project.architecture.database && {
      label: "Data & Persistence",
      detail: project.architecture.database,
    },
    project.architecture.authOrMl && {
      label: "Security / ML Pipeline",
      detail: project.architecture.authOrMl,
    },
  ].filter(Boolean) as { label: string; detail: string }[];

  const decisions =
    architectureDecisions.length > 0
      ? architectureDecisions
      : project.features.slice(0, 4).map((f, i) => ({
          label: `Module ${i + 1}`,
          detail: f,
        }));

  return createPortal(
    <div
      className="modal-backdrop case-study-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="case-study-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <header className="case-study-modal__header">
          <div>
            <div className="case-study-modal__eyebrow-row">
              <span className="case-study-modal__eyebrow">
                CASE STUDY
              </span>
              <span className="case-study-modal__num">#{projectIndex + 1}</span>
            </div>
            <h2 id="modal-project-title" className="case-study-modal__title">
              {project.title}
            </h2>
            <p className="case-study-modal__tagline">{project.tagline}</p>
          </div>

          <div className="case-study-modal__actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-live-btn"
              >
                LIVE <ExternalLink size={14} />
              </a>
            )}
            {project.adminUrl && (
              <a
                href={project.adminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-github-btn"
                title="Open Admin Portal"
              >
                Admin <ExternalLink size={14} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-github-btn"
                title="View Source on GitHub"
              >
                <SiGithub size={15} /> Code
              </a>
            )}
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Close case study"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="case-study-modal__grid">
          {/* Left Column: Problem & Key Architecture Decisions */}
          <div className="case-study-modal__col">
            <div className="case-study-box">
              <h3 className="case-study-box__label">
                <Layers size={14} /> PROBLEM &amp; MOTIVATION
              </h3>
              <p className="case-study-box__text">{project.problem}</p>
            </div>

            <div className="case-study-box">
              <h3 className="case-study-box__label">
                <Wrench size={14} /> KEY ARCHITECTURE DECISIONS
              </h3>
              <ol className="case-study-decisions">
                {decisions.map((item, idx) => (
                  <li key={item.label}>
                    <span className="case-study-decisions__idx">{idx + 1}</span>
                    <div>
                      <strong>{item.label}:</strong> <span>{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Stack Components & Highlights */}
          <div className="case-study-modal__col">
            <div className="case-study-box">
              <h3 className="case-study-box__label">
                <Layers size={14} /> STACK COMPONENTS
              </h3>
              <ul className="case-study-stack-list">
                {project.stack.map((tech) => (
                  <li key={tech} className="skill-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="case-study-highlights-row">
              <div className="case-study-mini case-study-mini--amber">
                <span className="case-study-mini__label">
                  <AlertTriangle size={13} /> CHALLENGE SOLVED
                </span>
                <p>{project.solution}</p>
              </div>
              <div className="case-study-mini case-study-mini--green">
                <span className="case-study-mini__label">
                  <CheckCircle2 size={13} /> KEY OUTCOME
                </span>
                <p>{project.features[0] ?? project.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}
