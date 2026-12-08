import type { ProjectItem } from "../types/portfolio";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

interface ProjectCardProps {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <div className="project-card__meta">
          <span className="project-card__index">{project.id}</span>
          {project.badge && <span className="project-card__badge">{project.badge}</span>}
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <p className="project-card__description">{project.description}</p>
      </div>

      <div className="project-card__bottom">
        <ul className="project-card__stack" aria-label={`${project.title} technology stack`}>
          {project.stack.map((technology) => (
            <li key={technology} className="skill-tag skill-tag--small">
              {technology}
            </li>
          ))}
        </ul>
        <div className="project-card__links">
          <button
            type="button"
            className="btn btn--secondary btn--small project-card__details"
            onClick={() => onSelectProject(project)}
          >
            Explore details <ArrowUpRight aria-hidden="true" size={15} />
          </button>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__icon-link"
              aria-label={`View ${project.title} source on GitHub`}
              title="GitHub source"
            >
              <SiGithub aria-hidden="true" size={17} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__icon-link"
              aria-label={`Open ${project.title} live demo`}
              title="Live demo"
            >
              <ExternalLink aria-hidden="true" size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
