// Chay SengHap's portfolio data
// Follows verified information principles from Chay_SengHap_Doodle_Portfolio_Planner.md

export const profile = {
  name: 'Chay SengHab',
  role: 'Software Engineering Student · Full-Stack Developer',
  headline: 'Designing & building thoughtful software, one project at a time.',
  bio: 'Software Engineering student at the Cambodia Academy of Digital Technology (CADT) focused on full-stack web apps, mobile development, AI/OCR research, and clean UI/UX design.',
  availability: 'Open to opportunities',
  location: 'Phnom Penh, Cambodia',
  email: 'senghabchay@gmail.com',
  githubUrl: 'https://github.com/Chay-SengHap',
  linkedinUrl: 'https://linkedin.com',
};

export const projects = [
  {
    id: 'khmer-ocr',
    title: 'Khmer OCR for LLM Pre-Training',
    eyebrow: 'CAPSTONE RESEARCH · YEAR 3',
    doodleTag: '★ AI & OCR',
    description:
      'Research project focused on digitizing printed Khmer literature using Optical Character Recognition to expand and improve Khmer language datasets for LLM pre-training.',
    problem:
      'Printed Khmer literature lacks machine-readable corpora, limiting Khmer representation in modern language models.',
    solution:
      'Built an end-to-end OCR digitization pipeline and review interface backed by Express and PostgreSQL to extract, verify, and structure Khmer text.',
    technologies: ['React', 'Express', 'PostgreSQL', 'OCR'],
    repositoryUrl: 'https://github.com/Chay-SengHap/OCR-for-LLM-Pre-Training-Capstone-Year-3',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'delivery-rush',
    title: 'Delivery Rush',
    eyebrow: '3D GAME DEVELOPMENT',
    doodleTag: '🎮 Unity & C#',
    description:
      'A 3D delivery game featuring an interactive city, scooter driving mechanics, timed delivery missions, traffic systems, and in-game rewards.',
    problem: '',
    solution: '',
    technologies: ['Unity', 'C#', '3D Physics'],
    repositoryUrl: 'https://github.com/Chay-SengHap/GameDev-MidTerm-Project',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'tvercv',
    title: 'TverCV',
    eyebrow: 'FULL-STACK · AI WEB APP',
    doodleTag: '✨ AI Resume Builder',
    description:
      'An AI-powered CV builder that helps users create professional resumes without needing design skills, featuring an intuitive editor and AI-powered text enhancement.',
    problem: '',
    solution: '',
    technologies: ['React', 'Node.js', 'Express', 'Google AI Studio'],
    repositoryUrl: 'https://github.com/Chay-SengHap/TverCV',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'phsa-digital',
    title: 'Phsa Digital',
    eyebrow: 'E-COMMERCE WEB DESIGN',
    doodleTag: '🛒 Fresh & Responsive',
    description:
      'A responsive grocery shopping website that makes browsing fresh produce, exploring healthy and budget-friendly meal sets, and managing a shopping cart simple.',
    problem: '',
    solution: '',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
    repositoryUrl: 'https://github.com/Chay-SengHap/Year2_WebDesign_Project_PhsaDigital',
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
    id: 'khmer-ocr',
    title: 'Khmer OCR for LLMs',
    category: 'AI & Research',
    description: 'Digitizing printed Khmer literature with OCR to build Khmer datasets for LLM pre-training.',
    src: '/Image/terminal-mockup.jpg',
    alt: 'Khmer OCR for LLM Pre-Training Preview',
    badge: 'CAPSTONE',
    targetSection: '#khmer-ocr',
  },
  {
    id: 'tvercv',
    title: 'TverCV',
    category: 'AI Web App',
    description: 'AI-powered CV builder with clean templates and smart text enhancement.',
    src: '/Image/task-engine.jpg',
    alt: 'TverCV Resume Builder Preview',
    badge: 'FULL-STACK',
    targetSection: '#tvercv',
  },
  {
    id: 'delivery-rush',
    title: 'Delivery Rush',
    category: '3D Game Dev',
    description: '3D scooter delivery game with timed missions, city traffic, and rewards in Unity.',
    src: '/Image/metrics-dashboard.jpg',
    alt: 'Delivery Rush Unity Game Preview',
    badge: 'UNITY 3D',
    targetSection: '#delivery-rush',
  },
  {
    id: 'phsa-digital',
    title: 'Phsa Digital',
    category: 'Web Design',
    description: 'Responsive grocery shopping site with fresh produce browsing, meal sets, and cart.',
    src: '/Image/sketch-wireframe.jpg',
    alt: 'Phsa Digital Grocery Storefront Preview',
    badge: 'FRONTEND',
    targetSection: '#phsa-digital',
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

