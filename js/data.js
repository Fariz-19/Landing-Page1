/* ==========================================================================
   PORTFOLIO DATA (js/data.js)
   ==========================================================================
   Edit ONLY this file to change text, links, projects, skills, tools,
   journey milestones, or contact details across the entire website.
   Save the file and refresh index.html to see your changes immediately.
   ========================================================================== */

const PORTFOLIO_DATA = {
  /* === BRAND & PERSONAL INFO === */
  brand: {
    monogram: "F.",
    name: "Fariz.",
    fullName: "Fariz",
    greeting: "HI, I'M",
    tagline: "AI BUILDER, WEB DEVELOPER & PROBLEM SOLVER.",
    intro:
      "I build digital experiences and intelligent systems that solve real problems and create impact.",
    heroAside: "Building ideas into intelligent, meaningful products.",
    ctaText: "EXPLORE MY WORK",
    ctaHref: "#work",
    connectText: "LET'S CONNECT",
    connectHref: "#contact",
  },

  /* === NAVIGATION LINKS ===
     Keep href matching the section id in index.html (#home, #work, etc.). */
  navLinks: [
    { number: "01.", label: "HOME", href: "#home", target: "home" },
    { number: "02.", label: "WORK", href: "#work", target: "work" },
    { number: "03.", label: "ABOUT", href: "#about", target: "about" },
    { number: "04.", label: "JOURNEY", href: "#journey", target: "journey" },
    { number: "05.", label: "CONTACT", href: "#contact", target: "contact" },
  ],

  /* === SOCIAL LINKS ===
     Supported icon keys: "github", "linkedin", "email" */
  socials: [
    {
      name: "GitHub",
      icon: "github",
      url: "https://github.com/fariz",
      ariaLabel: "Visit Fariz on GitHub",
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      url: "https://linkedin.com/in/fariz",
      ariaLabel: "Connect with Fariz on LinkedIn",
    },
    {
      name: "Email",
      icon: "email",
      url: "mailto:hello@fariz.dev",
      ariaLabel: "Send an email to Fariz",
    },
  ],

  /* === SELECTED WORK / PROJECTS SECTION (02.) ===
     Add or remove objects here to update the horizontal project slider.
     To use your own screenshot:
       1. Place the image inside /assets/images/ (example: fai-preview.jpg)
       2. Set image: "./assets/images/fai-preview.jpg"
     When image is empty (""), a built-in dark artwork matching visualType displays.
     Supported visualType values: "eclipse", "dashboard", "chat", "nodes", "pulse", "studio" */
  workSection: {
    number: "02.",
    titleLines: ["SELECTED", "WORK"],
    description:
      "A collection of projects that reflect my passion for building, exploring, and solving.",
    viewAllText: "VIEW ALL PROJECTS",
  },

  projects: [
    {
      number: "01",
      title: "FAI",
      category: "AI PLATFORM",
      description:
        "An AI platform that learns from collective human intelligence.",
      image: "", // e.g. "./assets/images/project-fai.jpg"
      visualType: "eclipse",
      year: "2026",
      role: "Product Design & Full-Stack Build",
      stack: ["Python", "Next.js", "OpenAI API", "PostgreSQL"],
      overview:
        "FAI explores how distributed human insight can refine AI responses in real time. I designed the interaction flow, retrieval pipeline, and calm dark-mode reading interface to keep reasoning transparent.",
      outcome:
        "Reduced repetitive prompt refinement and improved team answer relevance during prototype testing.",
      link: "https://github.com/fariz/fai-platform",
      repo: "https://github.com/fariz/fai-platform",
    },
    {
      number: "02",
      title: "FINANCE TRACKER",
      category: "DASHBOARD",
      description:
        "Smart finance dashboard for better decisions and financial clarity.",
      image: "", // e.g. "./assets/images/project-finance.jpg"
      visualType: "dashboard",
      year: "2026",
      role: "UI/UX Design & Frontend Engineering",
      stack: ["React", "Chart Logic", "Tailwind CSS", "LocalStorage"],
      overview:
        "A minimalist personal finance workspace focused on cash-flow clarity instead of spreadsheet clutter. It visualizes monthly savings rate, recurring bills, and spending categories in a distraction-free dark surface.",
      outcome:
        "Helped early testers track monthly goals in under two minutes per week with instant visual summaries.",
      link: "https://github.com/fariz/finance-tracker",
      repo: "https://github.com/fariz/finance-tracker",
    },
    {
      number: "03",
      title: "ENGLISH AI TUTOR",
      category: "WEB APP",
      description:
        "AI assistant for learning English effectively and interactively.",
      image: "", // e.g. "./assets/images/project-tutor.jpg"
      visualType: "chat",
      year: "2025",
      role: "AI Integration & Web Development",
      stack: ["Python", "FastAPI", "React", "Speech API"],
      overview:
        "An interactive speaking and writing companion tailored for daily English practice. Learners pick real-world scenarios, receive gentle grammar feedback, and review vocabulary directly after each conversation.",
      outcome:
        "Built structured practice tracks covering interviews, daily conversations, and academic writing.",
      link: "https://github.com/fariz/english-ai-tutor",
      repo: "https://github.com/fariz/english-ai-tutor",
    },
    {
      number: "04",
      title: "NEURAL NOTES",
      category: "KNOWLEDGE TOOL",
      description:
        "Semantic note workspace that connects scattered ideas into insights.",
      image: "", // e.g. "./assets/images/project-notes.jpg"
      visualType: "nodes",
      year: "2025",
      role: "Concept, Design & Engineering",
      stack: ["JavaScript", "Python", "Embeddings", "IndexedDB"],
      overview:
        "Designed for students and builders who take hundreds of quick notes. Neural Notes clusters related ideas automatically and surfaces forgotten connections whenever you draft a new project brief.",
      outcome:
        "Made literature reviews and hackathon brainstorming dramatically faster without manual folder tagging.",
      link: "https://github.com/fariz/neural-notes",
      repo: "https://github.com/fariz/neural-notes",
    },
    {
      number: "05",
      title: "PULSE ANALYTICS",
      category: "WEB PLATFORM",
      description:
        "Lightweight product analytics built for clarity, speed, and privacy.",
      image: "", // e.g. "./assets/images/project-pulse.jpg"
      visualType: "pulse",
      year: "2025",
      role: "System Architecture & UI Design",
      stack: ["Next.js", "SQLite", "REST API", "CSS Variables"],
      overview:
        "A clean alternative to bloated analytics suites for indie builders. Focuses on page performance, top referrers, and core conversion events with zero invasive cookies.",
      outcome:
        "Sub-second dashboard loads and a single drop-in script under 2 KB.",
      link: "https://github.com/fariz/pulse-analytics",
      repo: "https://github.com/fariz/pulse-analytics",
    },
    {
      number: "06",
      title: "PROMPT STUDIO",
      category: "DEVELOPER TOOL",
      description:
        "Structured playground for drafting, comparing, and versioning prompts.",
      image: "", // e.g. "./assets/images/project-studio.jpg"
      visualType: "studio",
      year: "2024",
      role: "Tooling & Interface Craft",
      stack: ["HTML/CSS", "JavaScript", "JSON Schema", "Git"],
      overview:
        "Created to bring engineering discipline to prompt iteration. Test variables side by side, compare outputs cleanly, and export reusable prompt templates for production apps.",
      outcome:
        "Turned ad-hoc experimentation into reproducible workflows shared across study projects.",
      link: "https://github.com/fariz/prompt-studio",
      repo: "https://github.com/fariz/prompt-studio",
    },
  ],

  /* === ABOUT ME SECTION (03.) === */
  about: {
    number: "03.",
    titleLines: ["ABOUT", "ME"],
    text: "I'm a student, an AI enthusiast, and a builder. I believe in learning deeply, building consistently, and creating things that matter.",
    signatureText: "Fariz.",
    photo: "./assets/images/profile.png",
    photoAlt: "Portrait of Fariz",
    quote: "Curiosity is my strongest superpower.",
    quoteAuthor: "FARIZ",
    badgeText: "LEARNING  ·  BUILDING  ·  GROWING  ·  ",
  },

  /* === SKILLS & TOOLS SECTION (04.) ===
     Orbit skills sit around the glowing "F." emblem.
     Position values (x, y in percentages) place each skill around the elliptical rings.
     Supported icon keys: "brain", "python", "code", "design", "terminal", "react", "nextjs", "tailwind", "figma", "git" */
  skillsSection: {
    number: "04.",
    titleLines: ["SKILLS &", "TOOLS"],
    description:
      "The technologies and tools I use to bring ideas to life and build impactful solutions.",
    ctaText: "EXPLORE JOURNEY",
    ctaHref: "#journey",
    centerMonogram: "F.",
  },

  skills: [
    {
      name: "AI / ML",
      icon: "brain",
      note: "Applied LLMs, prompt engineering, and intelligent workflows.",
      ring: 3,
      angle: -90, // Top center
    },
    {
      name: "Web Development",
      icon: "code",
      note: "Fast, responsive interfaces with semantic HTML, CSS, JS, and React.",
      ring: 2,
      angle: -6, // Right
    },
    {
      name: "UI / UX Design",
      icon: "design",
      note: "Clear typographic systems, dark-mode craft, and user-first flows.",
      ring: 3,
      angle: 46, // Bottom right
    },
    {
      name: "Problem Solving",
      icon: "terminal",
      note: "Breaking ambiguous challenges into clean, shippable steps.",
      ring: 2,
      angle: 132, // Bottom left
    },
    {
      name: "Python",
      icon: "python",
      note: "Scripting, automation, backend APIs, and data prototyping.",
      ring: 3,
      angle: 192, // Left
    },
  ],

  /* === TOOLS LIST (1–4 dot proficiency level) === */
  tools: [
    { name: "Python", icon: "python", level: 4 },
    { name: "React", icon: "react", level: 3 },
    { name: "Next.js", icon: "nextjs", level: 3 },
    { name: "Tailwind CSS", icon: "tailwind", level: 4 },
    { name: "Figma", icon: "figma", level: 3 },
    { name: "Git & GitHub", icon: "git", level: 3 },
  ],

  /* === JOURNEY TIMELINE SECTION (05.) === */
  journeySection: {
    number: "05.",
    titleLines: ["MY", "JOURNEY"],
    description:
      "Key milestones in learning, building products, and growing at the intersection of AI and web craft.",
  },

  journey: [
    {
      period: "2026 — PRESENT",
      role: "Independent AI Builder & Web Developer",
      place: "Self-Directed Projects",
      summary:
        "Designing and shipping full-stack AI tools, interactive dashboards, and polished personal products that bridge research and everyday usefulness.",
    },
    {
      period: "2025",
      role: "Deep Dive into Applied AI & Full-Stack Craft",
      place: "Hackathons & Open Source",
      summary:
        "Built English AI Tutor and Neural Notes while exploring prompt architecture, semantic retrieval, and calm editorial frontend engineering.",
    },
    {
      period: "2024",
      role: "Started Building for the Web",
      place: "University & Independent Study",
      summary:
        "Mastered core fundamentals—HTML, CSS, JavaScript, Python, and Git—turning small curiosity experiments into working web apps.",
    },
  ],

  /* === CONTACT SECTION (06.) === */
  contact: {
    number: "06.",
    titleLines: ["LET'S", "CONNECT"],
    headline: "Have an idea worth building?",
    description:
      "I'm always open to interesting collaborations, thoughtful conversations about AI and design, or new opportunities to learn and build together.",
    email: "hello@fariz.dev",
    location: "Indonesia · Working Worldwide",
    availability: "Open for collaborations & freelance builds",
    formSuccessTitle: "Message prepared",
    formSuccessText:
      "Thanks for reaching out. Your note is ready — I typically respond within 24 hours.",
  },

  /* === FOOTER === */
  footer: {
    copyright: "© 2027 Fariz. Built with curiosity.",
    backToTop: "BACK TO TOP",
  },
};
