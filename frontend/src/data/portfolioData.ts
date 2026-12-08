import type { PortfolioData } from "../types/portfolio";

export const PORTFOLIO_DATA = {
  hero: {
    greeting: "Hi, I'm",
    name: "Shivam Kumar",
    role: "Software Engineer | Full-Stack Developer",
    headline: "Building full-stack applications, from API to interface.",
    intro:
      "I build web applications, backend services, and REST APIs with React.js, Node.js, Python, and SQL/NoSQL databases. I focus on practical features, clean code, and reliable user experiences.",
    supporting:
      "From booking workflows and NLP-powered resume analysis to authenticated APIs, I work across the interface, backend, and data layer.",
    availability:
      "Open to Software Engineer Intern, SDE, Full-Stack, and entry-level roles. Graduating March 2027.",
    resumePath: "/Shivam_Kumar_Resume.pdf",
  },
  about: {
    paragraphs: [
      "I'm a final-year B.Tech student in Computer Science and Engineering at Guru Ghasidas Vishwavidyalaya, Bilaspur. My foundation is in Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks, and I apply that foundation by building complete applications.",
      "My flagship projects include a full-stack hotel booking platform with JWT and Google OAuth authentication, and an NLP-powered resume analyzer that evaluates resumes against job descriptions. Both involve designing REST APIs, modelling data, and connecting everything to a responsive React.js interface. I also worked in a six-member team on an LSTM-based forecasting project that reached the Smart India Hackathon 2025 National Grand Finale.",
      "I'm strengthening my backend architecture and system design skills, and looking for a software engineering role where I can contribute to real products and grow with an experienced team.",
    ],
  },
  skills: [
    {
      category: "Programming languages",
      skills: ["Java", "Python", "JavaScript (ES6+)", "SQL", "C"],
    },
    {
      category: "Frontend development",
      skills: ["React.js", "Next.js", "CSS3", "Tailwind CSS", "Redux Toolkit", "Context API"],
    },
    {
      category: "Backend development",
      skills: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "JWT Authentication", "WebSocket"],
    },
    {
      category: "AI & machine learning",
      skills: ["Machine Learning", "NLP", "TensorFlow", "LSTM", "Sentence Transformers", "Pandas", "NumPy"],
    },
    {
      category: "Databases",
      skills: ["MongoDB", "MySQL", "SQLite", "Database Schema Design"],
    },
    {
      category: "CS fundamentals & tools",
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
      ],
    },
  ],
  experience: [
    {
      id: "inamigos",
      title: "Web Development Intern",
      organization: "InAmigos Foundation",
      type: "Internship",
      duration: "May 2026",
      overview:
        "Worked with the development team on the front end of the product, engineering reusable interface components that behave consistently across screen sizes and browsers.",
      highlights: [
        "Built responsive React.js interface components with JavaScript, HTML, and CSS, focusing on modular, reusable UI.",
        "Engineered responsive layouts so components behave consistently across mobile and desktop viewports.",
        "Debugged UI issues and organized styling into modular pieces to improve maintainability and reliability.",
        "Executed cross-browser testing and collaborated closely within a shared team codebase.",
      ],
      technologies: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
    },
    {
      id: "jpmorgan",
      title: "Software Engineering Job Simulation",
      organization: "JPMorgan Chase & Co. (via Forage)",
      type: "Virtual Job Simulation",
      duration: "January 2026",
      overview:
        "Completed a guided backend engineering simulation modeled on enterprise financial software workflows.",
      highlights: [
        "Implemented a layered backend workflow applying REST API design, MVC principles, and Controller-Service-Repository architecture.",
        "Integrated Apache Kafka messaging queues and an H2 in-memory database for event-driven processing.",
        "Validated and tested REST endpoints and request payloads using Postman.",
      ],
      technologies: ["REST APIs", "Apache Kafka", "H2 Database", "MVC Architecture", "Postman"],
    },
  ],
  projects: [
    {
      id: "equalirio",
      title: "Equalirio",
      tagline: "Full-stack hotel booking platform with guest and admin workflows.",
      badge: "Full-Stack",
      category: "Full-Stack",
      description:
        "A full-stack hotel booking platform featuring suite availability checks, real-time pricing, a multi-step reservation flow, Google OAuth login, and an admin dashboard for managing bookings and property listings.",
      problem:
        "Booking a room involves connected steps (selecting suites, checking dates, calculating dynamic pricing, confirming), while property managers need centralized operational control.",
      solution:
        "Built a unified full-stack application where guest reservation flows and administrative operations share one backend and database, secured via role-based access control.",
      features: [
        "Real-time suite availability checks and dynamic pricing calculation",
        "Multi-step reservation workflow with guest reviews and dining reservations",
        "Dual authentication supporting both JWT and Google OAuth sign-in",
        "Role-based access control separating guest flows from admin management tools",
      ],
      architecture: {
        frontend: "React.js, Tailwind CSS",
        backend: "Node.js, Express.js, REST APIs",
        database: "MongoDB",
        authOrMl: "JWT, Google OAuth, RBAC",
      },
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google OAuth", "Tailwind CSS"],
      githubUrl: "https://github.com/shivamkumar1104/EQUALIRIO",
    },
    {
      id: "resumeiq",
      title: "ResumeIQ",
      tagline: "NLP-powered resume analyzer for job-description fit and ATS readiness.",
      badge: "Full-Stack + NLP",
      category: "Full-Stack",
      description:
        "A full-stack resume analyzer that parses PDF and DOCX resumes, evaluates semantic similarity against job descriptions using NLP, and delivers an ATS-style skill-gap report.",
      problem:
        "Candidates often submit applications without knowing why their resume fails ATS filters or which domain keywords are missing for a specific role.",
      solution:
        "Developed an automated parsing and semantic analysis pipeline that compares resume content against target job descriptions and surfaces actionable edits.",
      features: [
        "Automated text extraction from both PDF and DOCX resume formats",
        "Semantic similarity scoring and keyword matching via Sentence Transformers",
        "ATS compliance checks and structured skill-gap diagnostics",
        "Interactive React.js dashboard presenting actionable improvement recommendations",
      ],
      architecture: {
        frontend: "React.js",
        backend: "Python, FastAPI, REST APIs",
        authOrMl: "NLP, Sentence Transformers",
      },
      stack: ["Python", "FastAPI", "React.js", "NLP", "Sentence Transformers"],
    },
    {
      id: "palm-oil-simulator",
      title: "Palm-Oil Tariff Simulator",
      tagline: "LSTM time-series forecasting model for tariff and economic impact analysis.",
      badge: "SIH 2025 National Finalist",
      category: "AI / ML",
      description:
        "A six-member team project that forecasts market trends using an LSTM deep learning model to evaluate the economic impact of palm-oil tariff policy changes.",
      problem:
        "Policymakers and analysts need data-driven projections to understand how shifts in import/export tariffs impact commodity pricing and domestic markets.",
      solution:
        "Engineered a time-series forecasting pipeline trained on historical market datasets to simulate tariff scenarios and project downstream market trends.",
      features: [
        "Deep learning LSTM time-series forecasting model",
        "Historical commodity data preprocessing and feature engineering",
        "Iterative model validation, testing, and error debugging",
      ],
      architecture: {
        backend: "Python Data Pipeline",
        authOrMl: "TensorFlow, LSTM, Pandas, NumPy",
      },
      stack: ["Python", "TensorFlow", "LSTM", "Pandas", "NumPy"],
    },
  ],
  achievements: [
    {
      id: "sih-2025",
      title: "National Grand Finalist — Smart India Hackathon 2025",
      issuer: "Ministry of Education, Government of India",
      year: "2025",
      description:
        "Selected for the National Grand Finale in a six-member team for building the Palm-Oil Tariff Simulator, demonstrating rapid engineering execution under strict deadlines.",
    },
    {
      id: "dsa-cp",
      title: "300+ DSA Problems Solved & 5-Star Problem Solving",
      issuer: "LeetCode (Java) & HackerRank (Python)",
      year: "Ongoing",
      description:
        "Solved over 300 algorithmic challenges on LeetCode in Java and achieved a 5-star badge in Problem Solving (Python) on HackerRank.",
    },
    {
      id: "cdac-security",
      title: "Ethical Hacking & Penetration Testing Certification",
      issuer: "C-DAC Noida",
      year: "2025",
      description:
        "Completed training in security fundamentals, network analysis, and vulnerability assessment—principles applied directly to building secure web APIs.",
      credentialPath: "/certificates/cdac-ethical-hacking-training.pdf",
    },
    {
      id: "gcp-genai",
      title: "Google Cloud Generative AI Study Jams",
      issuer: "Google Developer Student Clubs (GDSC) GGV",
      year: "2024",
      description:
        "Completed hands-on labs covering cloud infrastructure, generative AI workflows, and LLM application tooling.",
    },
    {
      id: "letsupgrade-dsa",
      title: "DSA with C++ Bootcamp",
      issuer: "LetsUpgrade",
      year: "Certificate",
      description: "Completed a focused bootcamp in data structures and algorithms using C++.",
      credentialPath: "/certificates/dsa-cpp-bootcamp.pdf",
    },
    {
      id: "coding-ninjas-genai",
      title: "Top 5 GenAI Projects to Crack 25 LPA+ Roles in 2026",
      issuer: "Coding Ninjas × AI Community, IIT Bombay",
      year: "Certificate",
      description: "Participated in a webinar on building generative AI projects for careers.",
      credentialPath: "/certificates/genai-projects-webinar.pdf",
    },
    {
      id: "inamigos-graphic-design-selection",
      title: "Graphic Design Internship Selection",
      issuer: "Internshala · InAmigos Foundation",
      year: "Certificate",
      description: "Selected for a graphic design internship at InAmigos Foundation.",
      credentialPath: "/certificates/internshala-graphic-design-selection.pdf",
    },
    {
      id: "inamigos-graphic-design",
      title: "Graphic Design Internship",
      issuer: "InAmigos Foundation",
      year: "Certificate",
      description: "Completed a graphic design internship with InAmigos Foundation.",
      credentialPath: "/certificates/inamigos-graphic-design-internship.pdf",
    },
    {
      id: "ggv-graphic-design-workshop",
      title: "Graphic Design Workshop",
      issuer: "IIIE Student Chapter, Guru Ghasidas Vishwavidyalaya",
      year: "Certificate",
      description: "Participated in a graphic design workshop at the university.",
      credentialPath: "/certificates/ggv-graphic-design-workshop.pdf",
    },
    {
      id: "gfg-ai-ml-workshop",
      title: "AI & ML Roadmap Technical Workshop",
      issuer: "GeeksforGeeks",
      year: "Certificate",
      description:
        "Participated in a technical workshop on the AI and ML roadmap. The certificate is issued to Shivam Barnwal.",
      credentialPath: "/certificates/gfg-ai-ml-workshop.pdf",
    },
    {
      id: "inamigos-web-development",
      title: "Web Development Internship",
      issuer: "InAmigos Foundation",
      year: "2026",
      description: "Completed a web development internship from May 6 to May 23, 2026.",
      credentialPath: "/certificates/inamigos-web-development-internship.pdf",
    },
  ],
  education: {
    institution: "Guru Ghasidas Vishwavidyalaya, Bilaspur, Chhattisgarh",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "July 2023 – March 2027",
    cgpa: "7.7 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  profiles: [
    {
      platform: "GitHub",
      url: "https://github.com/shivamkumar1104",
      handle: "@shivamkumar1104",
      stat: "Source code & full-stack repositories",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/shivam-kumar-563680292",
      handle: "Shivam Kumar",
      stat: "Experience, network & updates",
    },
    {
      platform: "LeetCode",
      url: "https://leetcode.com/u/Shivamkumar1104/",
      handle: "Shivamkumar1104",
      stat: "300+ DSA problems solved in Java",
    },
  ],
  contact: {
    heading: "Let's build something together",
    subheading:
      "I'm looking for software engineering internships and entry-level roles. If you have an opening, a project, or a question about my work, send me a message and I'll reply as soon as I can.",
    email: "shivamkumaar2004@gmail.com",
    phone: "+91-7493056960",
    location: "Bilaspur, Chhattisgarh, India",
  },
} satisfies PortfolioData;
