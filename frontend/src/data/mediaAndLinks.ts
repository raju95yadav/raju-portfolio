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
  portrait: "/images/raju-avatar.jpg",
  favicon: "/favicon.svg",
  resume: "/Raju_Kumar_Resume.pdf",
  projects: {
    "talk-sphere": "/images/projects/talk-sphere.png",
    "glam-beauty": "/images/projects/glam-beauty.png",
    "medledger-ehr": "/images/projects/healthcare-blockchain.jpg",
  } as Record<string, string>,
  certificates: {
    nitInternship: "/certificates/nit-internship-2026.pdf",
    nitInternshipImage: "/certificates/nit-internship-certificate.jpg",
  },
} as const;

export const PORTFOLIO_LINKS = {
  github: "https://github.com/raju95yadav",
  linkedin: "https://www.linkedin.com/in/raju-kumar27",
  email: "rajuyadavsky489@gmail.com",
  phone: "+91 9576207053",
  whatsappNumber: "919576207053",
  projects: {
    "talk-sphere": {
      github: "https://github.com/raju95yadav/talk-sphere",
      live: "https://talk-sphere-pi.vercel.app/",
    },
    "glam-beauty": {
      github: "https://github.com/raju95yadav/beauty-glam",
      live: "https://beauty-glam-five.vercel.app",
      admin: "https://beauty-admin-pied.vercel.app",
    },
    "medledger-ehr": {
      github: "",
      live: "",
    },
  } as Record<string, { github?: string; live?: string; admin?: string }>,
} as const;
