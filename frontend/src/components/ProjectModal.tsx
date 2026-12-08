import { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "../types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <header className="modal-content__header">
          <div>
            {project.badge && <span className="project-card__badge">{project.badge}</span>}
            <h2 id="modal-project-title">{project.title}</h2>
          </div>
          <button
            type="button"
            className="modal-content__close"
            aria-label="Close project details"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className="modal-content__body">
          <div className="modal-section">
            <h3>Problem</h3>
            <p>{project.problem}</p>
          </div>
          <div className="modal-section">
            <h3>Solution</h3>
            <p>{project.solution}</p>
          </div>
          <div className="modal-section">
            <h3>Key features</h3>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="modal-section">
            <h3>Technical architecture</h3>
            <dl className="architecture-list">
              {project.architecture.frontend && (
                <>
                  <dt>Frontend</dt>
                  <dd>{project.architecture.frontend}</dd>
                </>
              )}
              {project.architecture.backend && (
                <>
                  <dt>Backend</dt>
                  <dd>{project.architecture.backend}</dd>
                </>
              )}
              {project.architecture.database && (
                <>
                  <dt>Database</dt>
                  <dd>{project.architecture.database}</dd>
                </>
              )}
              {project.architecture.authOrMl && (
                <>
                  <dt>Security / ML</dt>
                  <dd>{project.architecture.authOrMl}</dd>
                </>
              )}
            </dl>
          </div>
        </div>

        <footer className="modal-content__footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <SiGithub aria-hidden="true" size={17} /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <ExternalLink aria-hidden="true" size={17} /> Live demo
            </a>
          )}
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
        </footer>
      </section>
    </div>
  );
}
