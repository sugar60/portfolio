export const portfolioData = {
  personal: {
    name: "Sayma",
    brandTitle: "SAYMA / STUDIO",
    studioTagline: "FULL-STACK ENGINEERING & DIGITAL PRODUCT ARCHITECTURE",
    role: "Full Stack Engineer & Web Architect",
    availability: "AVAILABLE FOR Q1/Q2 PROJECTS",
    heroHeadline: "CRAFTING HIGH-PERFORMANCE DIGITAL PRODUCTS THAT SCALE.",
    heroDescription: "Independent full-stack developer partnering with startups and visionary teams. Architecting reactive frontends, resilient REST backends, and robust database infrastructures — built for speed, security, and conversion.",
    location: "Remote / Worldwide",
    timezone: "UTC+5:30 (IST)",
    email: "mansoorisayma551@gmail.com",
    github: "https://github.com/sugar60",
    linkedin: "https://linkedin.com/in/",
    resumeUrl: "https://drive.google.com/file/d/1D7CY5kKKCrnWgz9Cv9jkkWVvQP8bh1Wg/view?usp=sharing",
    stats: [
      { value: "15+", label: "PROJECTS DELIVERED", detail: "End-to-end full-stack applications" },
      { value: "99.8%", label: "API RELIABILITY", detail: "Optimized uptime & fast queries" },
      { value: "3-STAGE", label: "PROVEN PROCESS", detail: "Idea, Conception, Launch" },
      { value: "100%", label: "CLEAN CODE", detail: "Modular, tested & maintainable" }
    ]
  },

  marquee: [
    "REACT.JS",
    "NODE.JS",
    "EXPRESS",
    "MONGODB",
    "POSTGRESQL",
    "REST APIS",
    "TYPESCRIPT",
    "TAILWIND CSS",
    "FULL-STACK ARCHITECTURE",
    "HIGH-PERFORMANCE WEB",
    "CLEAN CODE"
  ],

  // Signature 3-step methodology from Kris Anfalova's studio design
  process: [
    {
      number: "01",
      stage: "IDEA & ARCHITECTURE",
      subtitle: "Discovery, System Modeling & Technical Strategy",
      description: "Every robust application begins with rigorous technical planning. We analyze product requirements, define RESTful API contracts, architect scalable database schemas (MongoDB / SQL), and choose the optimal frontend component patterns.",
      tags: ["Requirements Analysis", "Schema Design", "API Specs", "System Architecture"],
      highlight: "Rock-solid foundations prevent technical debt before writing a single line of code."
    },
    {
      number: "02",
      stage: "CONCEPTION & CRAFT",
      subtitle: "Iterative Full-Stack Development & UI Polish",
      description: "Bringing the product to life with high velocity. Developing modular React components, integrating secure JWT authentication, building robust Express endpoints, and engineering responsive interfaces with pixel-perfect precision.",
      tags: ["React Frontend", "Express Endpoints", "Auth & Security", "State Management", "Responsive UI"],
      highlight: "Clean, type-safe, and self-documenting code built for rapid iteration."
    },
    {
      number: "03",
      stage: "LAUNCH & SCALE",
      subtitle: "Testing, Deployment, Performance & Production Handover",
      description: "Thorough testing with Postman and cross-device audits. Optimizing bundle sizes, establishing automated deployment pipelines (Vercel, Netlify, Cloud), and handing over turnkey code ready for high user traffic.",
      tags: ["Lighthouse Optimization", "Cloud Deployment", "Production Monitoring", "Turnkey Handover"],
      highlight: "Seamless launch execution with sub-second page loads and maximum reliability."
    }
  ],

  projects: [
    {
      id: "01",
      title: "DevHub Community Platform",
      category: "FULL-STACK WEB APP",
      year: "2025",
      client: "Developer Social Ecosystem",
      description: "A production-grade developer platform with authenticated user profiles, markdown-enabled technical articles, real-time nested comments, and comprehensive RESTful API endpoints.",
      tags: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "REST API"],
      metrics: "< 180ms API Response • Responsive Mobile Architecture",
      githubUrl: "https://github.com/sugar60",
      demoUrl: "https://github.com/sugar60",
      accent: "#ff3b30",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "02",
      title: "PulseStore E-Commerce & Analytics",
      category: "FULL-STACK COMMERCIAL",
      year: "2024",
      client: "Digital Retail Platform",
      description: "Modern storefront with dynamic cart state, inventory tracking, filtered product catalogs, and an administrative metrics dashboard for tracking order volume and revenue.",
      tags: ["React", "Express", "Node.js", "MongoDB", "Aggregation Pipeline", "Tailwind"],
      metrics: "Sub-second filtering • 100/100 Mobile UX",
      githubUrl: "https://github.com/sugar60",
      demoUrl: "https://github.com/sugar60",
      accent: "#ff3b30",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "03",
      title: "FlowBoard Task Engine",
      category: "BACKEND & WORKFLOW",
      year: "2024",
      client: "Productivity SaaS",
      description: "Kanban task management engine featuring role-based authorization, drag-and-drop workspace prioritization, deadline notifications, and granular CRUD API endpoints.",
      tags: ["React", "Node.js", "PostgreSQL", "REST Endpoints", "Modular CSS"],
      metrics: "Type-safe schemas • Zero regression suite",
      githubUrl: "https://github.com/sugar60",
      demoUrl: "https://github.com/sugar60",
      accent: "#ff3b30",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "04",
      title: "Minimal Studio Portfolio V2",
      category: "CREATIVE ENGINEERING",
      year: "2025",
      client: "Personal Brand & Studio",
      description: "Award-caliber brutalist developer portfolio inspired by Kris Anfalova's studio design. Powered by React 18, high-contrast typography, interactive retro terminal, and conversion-first quote engine.",
      tags: ["React 18", "Vite", "Custom Audio/Interactive UI", "Glass & Red Accent"],
      metrics: "Sub-50ms render • 0 Layout Shifts",
      githubUrl: "https://github.com/sugar60",
      demoUrl: "#",
      accent: "#ff3b30",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  services: [
    {
      index: "01",
      title: "FULL-STACK WEB DEVELOPMENT",
      summary: "End-to-end bespoke web applications engineered with modern React frontends and robust Node.js/Express backends.",
      deliverables: ["Single-Page Applications (SPAs)", "Complex UI State Management", "Clean Reusable Components", "Production Cloud Deployment"]
    },
    {
      index: "02",
      title: "REST API & BACKEND SYSTEMS",
      summary: "Custom API architecture, database schema modeling, authentication security, and lightning-fast server-side endpoints.",
      deliverables: ["JWT & OAuth Security", "MongoDB / PostgreSQL Modeling", "CRUD & Aggregation Pipelines", "Postman Documentation"]
    },
    {
      index: "03",
      title: "FRONTEND CRAFTSMANSHIP & UI/UX",
      summary: "Pixel-perfect, ultra-responsive interfaces with bold editorial aesthetics, micro-interactions, and accessible hierarchy.",
      deliverables: ["Responsive Mobile & Desktop", "Micro-Interactions & Animations", "Performance & SEO Optimization", "Dark Mode & High Contrast"]
    },
    {
      index: "04",
      title: "SYSTEM PERFORMANCE & REFACTORING",
      summary: "Auditing existing codebases to optimize rendering performance, fix bottlenecks, and migrate legacy code to modern React.",
      deliverables: ["Codebase Modernization", "Bundle Size Trimming", "Database Query Tuning", "Clean Code Standardization"]
    }
  ],

  skills: {
    categories: [
      { id: "all", name: "ALL TECHNOLOGIES" },
      { id: "frontend", name: "FRONTEND" },
      { id: "backend", name: "BACKEND & APIS" },
      { id: "database", name: "DATABASES" },
      { id: "devops", name: "DEVOPS & TOOLS" }
    ],
    items: [
      { name: "React.js", category: "frontend", level: "ADVANCED", code: "REACT", highlight: true },
      { name: "JavaScript (ES6+)", category: "frontend", level: "EXPERT", code: "JS", highlight: true },
      { name: "TypeScript", category: "frontend", level: "INTERMEDIATE", code: "TS" },
      { name: "Tailwind CSS", category: "frontend", level: "ADVANCED", code: "TW", highlight: true },
      { name: "HTML5 / Semantic", category: "frontend", level: "EXPERT", code: "HTML" },
      { name: "CSS3 / Modern CSS", category: "frontend", level: "ADVANCED", code: "CSS" },
      
      { name: "Node.js", category: "backend", level: "ADVANCED", code: "NODE", highlight: true },
      { name: "Express.js", category: "backend", level: "ADVANCED", code: "EXP", highlight: true },
      { name: "RESTful APIs", category: "backend", level: "ADVANCED", code: "REST", highlight: true },
      { name: "JWT Authentication", category: "backend", level: "INTERMEDIATE", code: "AUTH" },
      { name: "Java & OOP", category: "backend", level: "INTERMEDIATE", code: "JAVA" },
      { name: "C# & .NET Basics", category: "backend", level: "FOUNDATIONAL", code: "C#" },

      { name: "MongoDB & Mongoose", category: "database", level: "ADVANCED", code: "MDB", highlight: true },
      { name: "PostgreSQL & SQL", category: "database", level: "INTERMEDIATE", code: "SQL" },
      { name: "Schema Modeling", category: "database", level: "ADVANCED", code: "SCHEMA" },

      { name: "Git & GitHub", category: "devops", level: "ADVANCED", code: "GIT", highlight: true },
      { name: "Postman API Testing", category: "devops", level: "ADVANCED", code: "POSTMAN" },
      { name: "Vite Tooling", category: "devops", level: "ADVANCED", code: "VITE" },
      { name: "Docker Basics", category: "devops", level: "FOUNDATIONAL", code: "DOCKER" },
      { name: "Vercel / Cloud Deploy", category: "devops", level: "ADVANCED", code: "CLOUD" }
    ]
  }
};
