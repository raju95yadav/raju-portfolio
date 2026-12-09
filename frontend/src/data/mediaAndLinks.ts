/**
 * Centralized Media & External Links Registry
 * -------------------------------------------
 * Drop any new project screenshots into:
 *   frontend/public/images/projects/<project-id>.png (or .jpg / .webp / .svg)
 * Drop any new certificates into:
 *   frontend/public/certificates/<file>.pdf
 *
 * Then register the path or URL here so the entire portfolio stays organized.
 */

export const PORTFOLIO_MEDIA = {
  portrait: "/images/shivam-kumar-portrait.jpeg",
  favicon: "/favicon.png",
  resume: "/Shivam_Kumar_Resume.pdf",
  projects: {
    equalirio: "/images/projects/equalirio.svg",
    resumeiq: "/images/projects/resumeiq.svg",
    "palm-oil-simulator": "/images/projects/palm-oil-simulator.svg",
  } as Record<string, string>,
  certificates: {
    cdacSecurity: "/certificates/cdac-ethical-hacking-training.pdf",
    dsaCpp: "/certificates/dsa-cpp-bootcamp.pdf",
    genAiWebinar: "/certificates/genai-projects-webinar.pdf",
    inamigosSelection: "/certificates/internshala-graphic-design-selection.pdf",
    inamigosInternship: "/certificates/inamigos-graphic-design-internship.pdf",
  },
} as const;

export const PORTFOLIO_LINKS = {
  github: "https://github.com/shivamkumar1104",
  linkedin: "https://www.linkedin.com/in/shivam-kumar-563680292",
  leetcode: "https://leetcode.com/",
  email: "shivamkumaar2004@gmail.com",
  phone: "+91-7493056960",
  whatsappNumber: "917493056960",
  projects: {
    equalirio: {
      github: "https://github.com/shivamkumar1104/EQUALIRIO",
      live: "",
    },
    resumeiq: {
      github: "",
      live: "",
    },
    "palm-oil-simulator": {
      github: "",
      live: "",
    },
  } as Record<string, { github?: string; live?: string }>,
} as const;
