export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  type: "Internship" | "Virtual Job Simulation";
  duration: string;
  location?: string;
  overview: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectArchitecture {
  frontend?: string;
  backend?: string;
  database?: string;
  authOrMl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  badge?: string;
  category: "Full-Stack" | "Blockchain";
  description: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: ProjectArchitecture;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  adminUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  credentialPath?: string;
}

export interface ProfileLink {
  platform: string;
  url: string;
  handle: string;
  stat: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  cgpa: string;
  coursework: string[];
}

export interface ContactInfo {
  heading: string;
  subheading: string;
  email: string;
  phone: string;
  location: string;
}

export interface PortfolioData {
  hero: {
    greeting: string;
    name: string;
    role: string;
    headline: string;
    intro: string;
    supporting: string;
    availability?: string;
    resumePath: string;
  };
  about: {
    paragraphs: string[];
  };
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  education: Education;
  profiles: ProfileLink[];
  contact: ContactInfo;
}
