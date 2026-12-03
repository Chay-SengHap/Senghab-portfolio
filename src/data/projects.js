// Chay SengHap's portfolio data
// Follows verified information principles from Chay_SengHap_Doodle_Portfolio_Planner.md

export const profile = {
  name: 'Chay SengHab',
  role: 'Full-stack Developer',
  headline: 'Crafting thoughtful digital systems from sketchbook to production.',
  bio: 'I build end-to-end web applications with a focus on clean interfaces, resilient backend architecture, and purposeful user interactions. I value software that feels natural to use, reliable to maintain, and genuinely solves problems.',
  availability: 'Open to opportunities',
  location: 'Available remotely & locally',
  email: 'senghabchay@gmail.com', // Add your contact email (e.g. contact@chaysenghap.com)
  githubUrl: 'https://github.com/Chay-SengHap',
  linkedinUrl: 'https://linkedin.com', // Customize with your LinkedIn profile
};

export const projects = [
  {
    id: 'portfolio-terminal',
    title: 'Interactive Doodle Portfolio & Web Terminal',
    eyebrow: 'FLAGSHIP PROJECT',
    doodleTag: '★ Front-end Craft',
    description:
      'A personal developer portfolio blending hand-drawn editorial sketchbook aesthetics with a functional browser terminal, custom SVG animations, and responsive architecture.',
    problem: 'Developer portfolios frequently look identical and impersonal.',
    solution:
      'Designed a distinct paper-and-ink visual language with interactive exploration via terminal commands and lightweight SVG stroke animations.',
    technologies: ['React 18', 'Tailwind CSS', 'Framer Motion', 'Vite', 'SVG'],
    repositoryUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
  },
  {
    id: 'api-hub',
    title: 'Real-time Task & Workflow Engine',
    eyebrow: 'FULL-STACK APPLICATION',
    doodleTag: '⚡ Systems & APIs',
    description:
      'A lightweight collaboration engine with RESTful endpoints, event-driven state sync, and persistent caching for distributed team sprints.',
    problem: 'Complex team workflows often get bogged down by heavyweight tooling.',
    solution:
      'Implemented clean data models, structured database indexing, and streamlined API contracts to maintain low latency under load.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'React'],
    repositoryUrl: 'https://github.com',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'data-lens',
    title: 'Developer Metrics & Log Visualizer',
    eyebrow: 'DEVELOPER TOOLING',
    doodleTag: '✎ Data & UI',
    description:
      'An intuitive log inspection and query visualization tool enabling engineers to monitor error anomalies and API health metrics without context-switching.',
    problem: 'Raw application logs are dense and cumbersome to parse during incident triaging.',
    solution:
      'Built interactive filtering, query shortcuts, and sparkline charts for fast error diagnosis and system introspection.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    repositoryUrl: 'https://github.com',
    liveUrl: '',
    featured: false,
  },
];

export const skillsCategories = [
  {
    category: 'Frontend & Interface',
    note: 'Responsive, accessible, fluid',
    skills: ['React', 'JavaScript (ESNext)', 'HTML5 / Semantic Web', 'Tailwind CSS', 'Framer Motion', 'Responsive UI / UX'],
  },
  {
    category: 'Backend & APIs',
    note: 'Dependable, structured, clean',
    skills: ['Node.js', 'RESTful API Design', 'Express', 'Authentication & JWT', 'Server-side Logic', 'API Integration'],
  },
  {
    category: 'Databases & Systems',
    note: 'Data integrity & speed',
    skills: ['PostgreSQL', 'SQL / Relational Schema', 'MongoDB', 'Redis Caching', 'Data Modeling', 'Database Query Tuning'],
  },
  {
    category: 'Tooling & Workflow',
    note: 'Pragmatic developer habits',
    skills: ['Git & GitHub', 'Vite / Modern Bundlers', 'Postman / REST Clients', 'Linux / Bash Terminal', 'Performance Profiling', 'CI / CD Basics'],
  },
];

export const showcaseArcItems = [
  {
    id: 'portfolio-terminal',
    title: 'Interactive Terminal',
    category: 'Front-end Craft',
    description: 'Sketchbook aesthetics with responsive in-browser bash command terminal.',
    src: '/Image/terminal-mockup.jpg',
    alt: 'Interactive Developer Terminal Preview',
    badge: 'FLAGSHIP',
    targetSection: '#portfolio-terminal',
  },
  {
    id: 'api-hub',
    title: 'Task & Workflow Engine',
    category: 'Full-Stack Systems',
    description: 'Event-driven task management with low-latency REST endpoints & Redis sync.',
    src: '/Image/task-engine.jpg',
    alt: 'Task and Workflow Engine Dashboard',
    badge: 'SYSTEMS',
    targetSection: '#api-hub',
  },
  {
    id: 'data-lens',
    title: 'Metrics & Log Visualizer',
    category: 'Developer Tooling',
    description: 'Real-time telemetry sparklines, error triaging, and log stream filters.',
    src: '/Image/metrics-dashboard.jpg',
    alt: 'Developer Metrics and Telemetry Visualizer',
    badge: 'TOOLING',
    targetSection: '#data-lens',
  },
  {
    id: 'sketch-drafts',
    title: 'Notebook Wireframes',
    category: 'UI/UX Architecture',
    description: 'Hand-drawn interface blueprints, user flow diagrams, and layout specs.',
    src: '/Image/sketch-wireframe.jpg',
    alt: 'Architectural Wireframe Sketchbook',
    badge: 'PROTOTYPE',
    targetSection: '#about',
  },
  {
    id: 'api-architecture',
    title: 'System Topology',
    category: 'Backend & Data',
    description: 'PostgreSQL schema models, API gateway routing, and caching layers.',
    src: '/Image/api-system.jpg',
    alt: 'API Architecture & Database Schema Diagram',
    badge: 'BACKEND',
    targetSection: '#skills',
  },
  {
    id: 'maker-studio',
    title: 'Maker Persona',
    category: 'Editorial Story',
    description: 'The philosophy of turning rough sketchbook doodles into solid production code.',
    src: '/maker-sketch.png',
    alt: 'Chay SengHap Maker at Work Illustration',
    badge: 'MAKER',
    targetSection: '#about',
  },
];

