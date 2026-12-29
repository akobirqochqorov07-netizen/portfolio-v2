import { assetPath } from '@/lib/assetPath';

export interface ProjectCardData {
  num: string;
  name: string;
  category: string;
  description: string;
  liveUrl: string;
  githubUrl?: string;
  tags: string[];
  accent: string;
}

export interface AllProjectItem {
  name: string;
  category: 'Fintech' | 'AI & Ed-Tech' | 'Web & SaaS' | 'Services & Hospitality';
  tag: string;
  liveUrl: string;
  githubUrl?: string;
  description: string;
  previewImage: string;
  wireframeImage?: string;
}

export const OWNER = {
  name: "Akobir Qo'chqorov",
  shortName: 'AKOBIR',
  role: 'Business Analyst & Vibe Coder',
  age: 21,
  university: 'PDP University (Tashkent)',
  location: 'Tashkent, Uzbekistan',
  coordinates: '41.2995° N, 69.2401° E',
  landmark: 'Trilliant Business Centre · Tashkent',
  mapsUrl: 'https://maps.google.com/?q=Trilliant+Business+Center+Tashkent',
  email: 'akobirqochqorov@gmail.com',
  telegram: 'https://t.me/akoow_007',
  telegramHandle: '@akoow_007',
  github: 'https://github.com/akobirqochqorov07-netizen',
  linkedin: 'https://www.linkedin.com/in/akobir-qochqorov-51b178345/',
  instagram: 'https://www.instagram.com/akbr.kv?igsh=NXl4cm1kZ2lhOWRt&utm_source=qr',
  avatarUrl: 'https://avatars.githubusercontent.com/u/228648815?v=4',
  portrait3DUrl: assetPath('/images/akobir-portrait.webp'),
  aboutParagraph:
    "I'm Akobir Qo'chqorov, a 21-year-old Business Analyst & Vibe Coder at PDP University in Tashkent. I bridge deep business analysis with AI-accelerated vibe coding and modern frontend engineering to turn complex ideas into fast, high-impact digital products.",
};

export const EXPERIENCES = [
  {
    id: '01',
    period: '2025 — PRESENT',
    company: 'PayFintech',
    role: 'Frontend Developer & Business Analyst',
    phase: 'FINTECH SYSTEMS',
    summary:
      'Designing banking interfaces, modular frontend widgets, and translating complex transaction requirements into intuitive UI logic.',
    highlights: ['Banking UI & Card Widgets', 'Transaction Flow Architecture', 'PRD & Logic Modeling'],
  },
  {
    id: '02',
    period: '2023 — 2024',
    company: 'Greenbyt',
    role: 'Frontend Developer',
    phase: 'ENERGY ANALYTICS',
    summary:
      'Developed modular frontend architectures, managed real-time energy data dashboards, and optimized web application performance.',
    highlights: ['Modular React/Next.js', 'Energy Data Dashboards', 'Performance Optimization'],
  },
  {
    id: '03',
    period: '2023',
    company: 'Humans & Uztelecom',
    role: 'Customer Support Specialist',
    phase: 'USER EMPATHY',
    summary:
      'Interacted with hundreds of customers daily, resolving technical issues and mastering real-world user communication dynamics.',
    highlights: ['Technical Troubleshooting', 'User Pain-Point Discovery', 'High-Volume Support'],
  },
  {
    id: '04',
    period: '2022',
    company: 'Comnet',
    role: 'Network Support Technician',
    phase: 'INFRASTRUCTURE',
    summary:
      'Diagnosed gateway and router configuration issues and supported users on broadband and network connection setups.',
    highlights: ['Gateway & Router Diagnostics', 'Broadband Setup', 'Client Support'],
  },
  {
    id: '05',
    period: '2022 — 2023',
    company: 'Fly Media',
    role: 'Mobilographer & Video Creator',
    phase: 'CREATIVE AGENCY',
    summary:
      'Shot, directed, and edited high-retention vertical reels, commercial promos, and visual brand stories for agency clients.',
    highlights: ['Commercial Reels & Shooting', 'Color Grading & Motion', 'Visual Brand Storytelling'],
  },
];

export const SKILLS = [
  { name: 'HTML & CSS', level: 95, category: 'Engineering' },
  { name: 'Tailwind CSS', level: 95, category: 'Engineering' },
  { name: 'JS & TypeScript', level: 90, category: 'Engineering' },
  { name: 'React & Next.js', level: 90, category: 'Engineering' },
  { name: 'Agile & Scrum', level: 85, category: 'Analysis' },
  { name: 'BPMN & UML', level: 80, category: 'Analysis' },
  { name: 'PRD Design', level: 80, category: 'Analysis' },
  { name: 'Figma (UI/UX)', level: 80, category: 'Design' },
  { name: 'Data Analysis & SQL', level: 75, category: 'Analysis' },
];

export const SERVICES = [
  {
    num: '01',
    name: 'Frontend Engineering',
    description:
      'Crafting fast, modern, and scalable web applications with React, Next.js 15, TypeScript, and Tailwind CSS.',
    deliverables: ['Next.js / React Apps', 'TypeScript Architecture', 'Responsive & Accessible UI', 'Performance Tuning'],
  },
  {
    num: '02',
    name: 'Business Analysis & PRD',
    description:
      'Connecting business goals with technical execution using BPMN, UML, user stories, and clear functional specifications.',
    deliverables: ['Product Requirements (PRD)', 'BPMN / UML Flowcharts', 'User Stories & Backlog', 'SQL & Data Insights'],
  },
  {
    num: '03',
    name: 'UI/UX & Creative Motion',
    description:
      'Designing clean editorial interfaces, interactive prototypes in Figma, and fluid Framer Motion / 3D experiences.',
    deliverables: ['Figma Design Systems', 'Interactive Prototyping', 'Framer Motion & 3D', 'High-Contrast Dark UI'],
  },
  {
    num: '04',
    name: 'Full-Cycle Hybrid Delivery',
    description:
      'Using business analysis to define what should be built and frontend engineering to ship it cleanly to production.',
    deliverables: ['Discovery to Deployment', 'Fintech & SaaS Dashboards', 'Multi-language (i18n)', 'CI/CD & Vercel Hosting'],
  },
];

export const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    num: '01',
    name: 'Payfintech',
    category: 'Fintech',
    description:
      'Modern banking interface with transaction flows, card management widgets, and secure, high-clarity financial form patterns.',
    liveUrl: 'https://payfintech.uz/',
    tags: ['Next.js', 'TypeScript', 'Banking UI', 'Business Analysis'],
    accent: 'from-violet-600/30 via-fuchsia-600/20 to-amber-500/20',
  },
  {
    num: '02',
    name: 'Greenbyte',
    category: 'Web App · Energy',
    description:
      'Energy analytics platform featuring real-time data visualization, modular architecture, and a responsive dark-mode dashboard.',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/GreenByte/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/GreenByte',
    tags: ['TypeScript', 'Next.js', 'Data Visualization', 'Dark Dashboard'],
    accent: 'from-emerald-500/30 via-teal-500/20 to-cyan-500/20',
  },
  {
    num: '03',
    name: 'Pully',
    category: 'Fintech · P2P',
    description:
      'Peer-to-peer payment platform unifying bank accounts and e-wallets into one fast, intuitive financial interface.',
    liveUrl: 'https://pully.uz/',
    tags: ['Fintech', 'P2P Payments', 'React', 'UX Architecture'],
    accent: 'from-blue-600/30 via-indigo-600/20 to-purple-500/20',
  },
  {
    num: '04',
    name: 'Arlo AI',
    category: 'AI / SaaS',
    description:
      'AI productivity assistant with conversational UI, prompt management, ElevenLabs voice integration, and real-time streaming.',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/ARLO-Ai/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/ARLO-Ai',
    tags: ['TypeScript', 'Next.js', 'AI Streaming', 'Voice UX'],
    accent: 'from-fuchsia-600/30 via-purple-600/20 to-cyan-500/20',
  },
  {
    num: '05',
    name: 'Intask',
    category: 'Productivity',
    description:
      'Task & productivity workspace with structured boards, smart reminders, and a focus-first, distraction-free layout.',
    liveUrl: 'https://intask.uz/',
    tags: ['Productivity', 'Boards & Flows', 'TypeScript', 'UI/UX'],
    accent: 'from-amber-500/30 via-orange-600/20 to-rose-500/20',
  },
  {
    num: '06',
    name: 'SkillSwap.uz',
    category: 'Ed-Tech · Fullstack',
    description:
      'Peer-to-peer student skill exchange platform with university auth, AI GitHub portfolio verification, and real-time Socket.io chat.',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/SkillSwap2/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/SkillSwap2',
    tags: ['Next.js', 'NestJS', 'Prisma', 'Socket.io'],
    accent: 'from-cyan-500/30 via-sky-600/20 to-indigo-500/20',
  },
];

export const ALL_PROJECTS: AllProjectItem[] = [
  {
    name: 'Payfintech',
    category: 'Fintech',
    tag: 'Fintech',
    liveUrl: 'https://payfintech.uz/',
    description: 'Modern banking interface with transaction flows & card widgets.',
    previewImage: assetPath('/images/projects/payfintech.jpg'),
    wireframeImage: assetPath('/images/projects/payfintech-wireframe.jpg'),
  },
  {
    name: 'Pully',
    category: 'Fintech',
    tag: 'Fintech',
    liveUrl: 'https://pully.uz/',
    description: 'P2P payment platform unifying bank accounts and e-wallets.',
    previewImage: assetPath('/images/projects/pully.jpg'),
    wireframeImage: assetPath('/images/projects/pully-wireframe.jpg'),
  },
  {
    name: 'Garant',
    category: 'Fintech',
    tag: 'Loyalty',
    liveUrl: 'https://garant-lemon.vercel.app/',
    description: 'Customer loyalty & rewards platform web application.',
    previewImage: assetPath('/images/projects/garant.jpg'),
    wireframeImage: assetPath('/images/projects/garant-wireframe.jpg'),
  },
  {
    name: 'Arlo AI',
    category: 'AI & Ed-Tech',
    tag: 'AI / SaaS',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/ARLO-Ai/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/ARLO-Ai',
    description: 'AI conversational assistant with prompt & voice workflows.',
    previewImage: assetPath('/images/projects/arlo-ai.jpg'),
    wireframeImage: assetPath('/images/projects/arlo-ai-wireframe.jpg'),
  },
  {
    name: 'SkillSwap',
    category: 'AI & Ed-Tech',
    tag: 'Ed-Tech',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/SkillSwap2/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/SkillSwap2',
    description: 'Peer-to-peer student skill exchange with AI verification.',
    previewImage: assetPath('/images/projects/skillswap.jpg'),
  },
  {
    name: 'VibeCoding',
    category: 'AI & Ed-Tech',
    tag: 'Vibe Coding',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/Vibecoding/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/Vibecoding',
    description: 'Interactive AI-driven vibe coding hub & rapid product studio.',
    previewImage: assetPath('/images/projects/vibecoding.jpg'),
  },
  {
    name: 'Greenbyte',
    category: 'Web & SaaS',
    tag: 'Web App',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/GreenByte/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/GreenByte',
    description: 'Real-time energy analytics platform & dark-mode dashboard.',
    previewImage: assetPath('/images/projects/greenbyte.jpg'),
  },
  {
    name: 'Intask',
    category: 'Web & SaaS',
    tag: 'Productivity',
    liveUrl: 'https://intask.uz/',
    description: 'Focus-first task & productivity workspace with boards.',
    previewImage: assetPath('/images/projects/intask.jpg'),
  },
  {
    name: 'Bahola',
    category: 'Web & SaaS',
    tag: 'Frontend',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/Bahola/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/Bahola',
    description: 'Next.js rating & evaluation web application.',
    previewImage: assetPath('/images/projects/bahola.jpg'),
  },
  {
    name: 'Elit Dekor',
    category: 'Web & SaaS',
    tag: 'E-Commerce',
    liveUrl: 'https://elitdecor.vercel.app/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/Elit-decor',
    description: 'Next.js 15 architectural gypsum catalog & 3D showroom.',
    previewImage: assetPath('/images/projects/elit-dekor.jpg'),
  },
  {
    name: 'OstimGlobal',
    category: 'Web & SaaS',
    tag: 'Corporate',
    liveUrl: 'https://ostimglobal.com/uz/home',
    description: 'Multi-language corporate web platform.',
    previewImage: assetPath('/images/projects/ostimglobal.jpg'),
  },
  {
    name: 'Tozago',
    category: 'Services & Hospitality',
    tag: 'Services',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/tozago/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/tozago',
    description: 'Vite + React + TypeScript service & booking platform.',
    previewImage: assetPath('/images/projects/tozago.jpg'),
  },
  {
    name: 'Oxen Travel',
    category: 'Services & Hospitality',
    tag: 'Travel',
    liveUrl: 'https://www.oxentravel.com/',
    description: 'Travel & tour experience digital platform.',
    previewImage: assetPath('/images/projects/oxen-travel.jpg'),
  },
  {
    name: 'TravelZone',
    category: 'Services & Hospitality',
    tag: 'Travel',
    liveUrl: 'https://akobirqochqorov07-netizen.github.io/TravelZone/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/TravelZone',
    description: 'Destination discovery and tour booking website.',
    previewImage: assetPath('/images/projects/travelzone.jpg'),
  },
  {
    name: '3BEY & Moxridin',
    category: 'Services & Hospitality',
    tag: 'Restoran',
    liveUrl: 'https://moxridin-sayt.vercel.app/',
    githubUrl: 'https://github.com/akobirqochqorov07-netizen/moxridin-sayt',
    description: 'Restaurant & hospitality websites (3BEY & Moxridin).',
    previewImage: assetPath('/images/projects/moxridin.jpg'),
  },
];
