import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDownRight,
  BrainCircuit,
  Braces,
  Boxes,
  CodeXml,
  Database,
  Download,
  Link2,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Network,
  ShieldCheck,
  Server,
  Wrench,
} from "lucide-react";
import {
  SiC,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpenjdk,
  SiPandas,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiSqlite,
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import type { ProjectItem } from "../types/portfolio";
import { CodingProfiles } from "../components/CodingProfiles";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { SectionHeader } from "../components/SectionHeader";
import { SkillBadge } from "../components/SkillBadge";

type ProjectFilter = "All" | "Full-Stack" | "AI / ML";

const skillIcons: Record<string, ReactNode> = {
  Java: <SiOpenjdk />,
  Python: <SiPython />,
  "JavaScript (ES6+)": <SiJavascript />,
  SQL: <Database />,
  C: <SiC />,
  "React.js": <SiReact />,
  "Next.js": <SiNextdotjs />,
  "CSS3": <SiCss />,
  "Tailwind CSS": <SiTailwindcss />,
  "Redux Toolkit": <SiRedux />,
  "Context API": <Braces />,
  "Node.js": <SiNodedotjs />,
  "Express.js": <SiExpress />,
  FastAPI: <SiFastapi />,
  "RESTful APIs": <Link2 />,
  "JWT Authentication": <ShieldCheck />,
  WebSocket: <Network />,
  "Machine Learning": <BrainCircuit />,
  NLP: <BrainCircuit />,
  TensorFlow: <SiTensorflow />,
  LSTM: <BrainCircuit />,
  "Sentence Transformers": <BrainCircuit />,
  Pandas: <SiPandas />,
  NumPy: <SiNumpy />,
  MongoDB: <SiMongodb />,
  MySQL: <SiMysql />,
  SQLite: <SiSqlite />,
  "Database Schema Design": <Database />,
  "Data Structures & Algorithms": <CodeXml />,
  "Object-Oriented Programming": <Boxes />,
  DBMS: <Database />,
  "Operating Systems": <Monitor />,
  "Computer Networks": <Network />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  Postman: <SiPostman />,
  "VS Code": <CodeXml />,
};

function SkillCategoryIcon({ category }: { category: string }) {
  if (category.includes("AI")) return <BrainCircuit aria-hidden="true" />;
  if (category.includes("Database")) return <Database aria-hidden="true" />;
  if (category.includes("Backend")) return <Server aria-hidden="true" />;
  if (category.includes("fundamentals")) return <Wrench aria-hidden="true" />;
  return <Braces aria-hidden="true" />;
}

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "submitted">("idle");
  const { hero, about, skills, experience, projects, achievements, education, profiles, contact } =
    PORTFOLIO_DATA;

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setFormStatus("submitted");
  };

  return (
    <main>
      <section id="home" className="hero-section">
        <div className="container hero-section__inner">
          <p className="hero-section__availability">
            <span className="status-dot" />
            {hero.availability}
          </p>
          <p className="hero-section__greeting">{hero.greeting}</p>
          <h1 className="hero-section__name">{hero.name}</h1>
          <p className="hero-section__role">{hero.role}</p>
          <h2 className="hero-section__headline">{hero.headline}</h2>
          <p className="hero-section__intro">{hero.intro}</p>
          <p className="hero-section__supporting">{hero.supporting}</p>

          <div className="hero-section__actions">
            <a href="#projects" className="btn btn--primary">
              View my projects <ArrowDownRight aria-hidden="true" size={17} />
            </a>
            <a
              href={hero.resumePath}
              download="Shivam_Kumar_Resume.pdf"
              className="hero-icon-link"
              aria-label="Download resume"
              title="Download resume"
            >
              <Download aria-hidden="true" size={19} />
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail aria-hidden="true" size={18} />
              <span className="sr-only">Let's connect</span>
            </a>
          </div>

          <CodingProfiles profiles={profiles} />

          <a className="hero-section__scroll" href="#about">
            <span className="hero-section__scroll-line" />
            Scroll to explore
          </a>
        </div>
        <div className="hero-section__orb" aria-hidden="true" />
        <div className="hero-section__grid" aria-hidden="true" />
      </section>

      <section id="about" className="section about-section">
        <div className="container">
          <SectionHeader title="About me" />
          <div className="about-section__layout">
            <figure className="about-section__portrait">
              <img
                src="/images/shivam-kumar-portrait.jpeg"
                alt="Portrait of Shivam Kumar"
                decoding="async"
              />
            </figure>
            <div className="about-section__content">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="about-section__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="container">
          <SectionHeader title="Technical skills" subtitle="Tools and technologies I work with." />
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group.category} className="skill-card">
                <header className="skill-card__header">
                  <span className="skill-card__icon">
                    <SkillCategoryIcon category={group.category} />
                  </span>
                  <div>
                    <span className="skill-card__number">
                      {String(skills.indexOf(group) + 1).padStart(2, "0")}
                    </span>
                    <h3 className="skill-card__title">{group.category}</h3>
                  </div>
                </header>
                <ul className="skill-card__list">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <SkillBadge icon={skillIcons[skill] ?? <CodeXml />} label={skill} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="container">
          <SectionHeader title="Experience" subtitle="Learning by building and collaborating." />
          <div className="experience-list">
            {experience.map((item) => (
              <article key={item.id} className="experience-card">
                <header className="experience-card__header">
                  <div>
                    <span className="experience-card__type">{item.type}</span>
                    <h3 className="experience-card__title">{item.title}</h3>
                    <p className="experience-card__org">{item.organization}</p>
                  </div>
                  <span className="experience-card__duration">{item.duration}</span>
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
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="container">
          <SectionHeader
            title="Featured projects"
            subtitle="Selected work across full-stack engineering and applied machine learning."
          />
          <div className="project-filters" aria-label="Filter projects by category">
            {(["All", "Full-Stack", "AI / ML"] as ProjectFilter[]).map((category) => (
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
                    : projects.filter((project) => project.category === category).length}
                </span>
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <section id="achievements" className="section achievements-section">
        <div className="container">
          <SectionHeader title="Achievements & certifications" />
          <div className="achievements-grid">
            {achievements.map((item) => (
              <article key={item.id} className="achievement-card">
                <span className="achievement-card__year">{item.year}</span>
                <h3 className="achievement-card__title">{item.title}</h3>
                <p className="achievement-card__issuer">{item.issuer}</p>
                <p className="achievement-card__desc">{item.description}</p>
                {item.credentialPath && (
                  <a
                    className="achievement-card__credential"
                    href={item.credentialPath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View certificate <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section education-section">
        <div className="container education-layout education-layout--single">
          <div className="education-block">
            <SectionHeader title="Education" />
            <article className="education-card">
              <span className="education-card__duration">{education.duration}</span>
              <h3 className="education-card__degree">{education.degree}</h3>
              <p className="education-card__institution">{education.institution}</p>
              <p className="education-card__cgpa">CGPA: {education.cgpa}</p>
              <div className="education-card__coursework">
                <h4>Relevant coursework</h4>
                <ul>
                  {education.coursework.map((course) => (
                    <li key={course} className="skill-tag skill-tag--small">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-info">
            <SectionHeader title={contact.heading} />
            <p className="contact-info__text">{contact.subheading}</p>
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
                  <span>Phone</span>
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
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(event) =>
                  setFormData((previous) => ({ ...previous, name: event.target.value }))
                }
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(event) =>
                  setFormData((previous) => ({ ...previous, email: event.target.value }))
                }
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formData.message}
                onChange={(event) =>
                  setFormData((previous) => ({ ...previous, message: event.target.value }))
                }
                placeholder="Tell me about the role or project..."
              />
            </div>
            <button type="submit" className="btn btn--primary">
              Send message <span aria-hidden="true">↗</span>
            </button>
            {formStatus === "submitted" && (
              <p className="contact-form__feedback" role="status">
                Your email app should open with this message addressed to {contact.email}.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
