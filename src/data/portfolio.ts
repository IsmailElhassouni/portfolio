export type ProjectCategory = "All" | "Full-Stack" | "Systems & AI" | "Mobile";

export interface Project {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  typeLabel: "Open Source" | "Live Product" | "Private Build";
  description: string;
  skills: string[];
  link?: string;
  featured?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  summary: string;
  stack: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  detail: string;
}

export const SOCIAL_LINKS = {
  github: "https://github.com/IsmailElhassouni",
  linkedin: "https://www.linkedin.com/in/ismail-elhassouni-07312a352/",
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Systems & AI",
  "Mobile",
];

export const PROJECTS: Project[] = [
  {
    id: "ft-transcendence",
    index: "01",
    name: "ft_transcendence",
    category: "Full-Stack",
    typeLabel: "Open Source",
    featured: true,
    description:
      "Real-time multiplayer Pong platform with live chat, matchmaking, and social profiles. Engineered end-to-end in TypeScript with Fastify, Prisma, WebSockets, Google OAuth, and containerized Docker deployment.",
    skills: ["TypeScript", "Fastify", "Prisma", "WebSocket", "Docker", "SPA"],
    link: "https://github.com/IsmailElhassouni/ft_transcendence",
  },
  {
    id: "leaffliction",
    index: "02",
    name: "Leaffliction",
    category: "Systems & AI",
    typeLabel: "Open Source",
    featured: true,
    description:
      "End-to-end CNN image-classification pipeline for plant leaf disease detection. Trained a model from scratch with structured dataset splitting, class balancing across six image augmentations, evaluation metrics, and top-3 predictions.",
    skills: ["Python", "TensorFlow / Keras", "OpenCV", "CNN", "Computer Vision"],
    link: "https://github.com/IsmailElhassouni/Leaffliction",
  },
  {
    id: "crafthttp",
    index: "03",
    name: "CraftHTTP Webserver",
    category: "Systems & AI",
    typeLabel: "Open Source",
    description:
      "Lightweight HTTP server written from scratch in C++98. Serves static and dynamic content while handling core HTTP methods (GET, POST, DELETE) with a clean, extensible architecture.",
    skills: ["C++98", "HTTP/1.1", "Sockets", "Systems"],
    link: "https://github.com/IsmailElhassouni/CraftHTTP",
  },
  {
    id: "vavafrica",
    index: "04",
    name: "Vavafrica.org",
    category: "Full-Stack",
    typeLabel: "Live Product",
    description:
      "Contributed to building the frontend for Vavafrica, an impact platform supporting children and women in Africa with essential needs, education, and healthcare initiatives.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://vavafrica.org/",
  },
  {
    id: "mionia-web",
    index: "05",
    name: "Mionia Platform",
    category: "Full-Stack",
    typeLabel: "Live Product",
    description:
      "Full-stack engineering across frontend interfaces and backend APIs for Mionia, built with a modular NestJS backend and a responsive React & TypeScript client.",
    skills: ["NestJS", "React", "TypeScript", "Tailwind CSS"],
    link: "https://mionia.com/",
  },
  {
    id: "mionia-mobile",
    index: "06",
    name: "Mionia Mobile App",
    category: "Mobile",
    typeLabel: "Private Build",
    description:
      "Cross-platform iOS and Android application built with React Native and Expo, featuring authentication, real-time synchronization, and responsive mobile UX.",
    skills: ["React Native", "Expo", "TypeScript", "Firebase"],
  },
  {
    id: "portfolio",
    index: "07",
    name: "Personal Portfolio",
    category: "Full-Stack",
    typeLabel: "Open Source",
    description:
      "This portfolio site—designed for clarity, speed, and typographic polish with React, TypeScript, custom theming, and automated GitHub Pages deployment.",
    skills: ["React", "TypeScript", "Vite", "EmailJS"],
    link: "https://github.com/IsmailElhassouni/portfolio",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & Mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "Laravel",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    label: "Systems, AI & DevOps",
    items: [
      "C",
      "C++",
      "Python",
      "TensorFlow / Keras",
      "OpenCV",
      "Docker",
      "WebSockets",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2025 — 2026",
    role: "Full-Stack Developer Intern",
    org: "UM6P The Forge",
    summary:
      "Contributed to building production web and mobile applications for a startup inside the UM6P Forge program.",
    stack: ["NestJS", "Next.js", "React", "React Native", "Firebase"],
  },
  {
    period: "2023",
    role: "Full-Stack Developer Intern",
    org: "OCP Group",
    summary:
      "Built an internal web application for managing and streamlining OCP Group internship applications.",
    stack: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2023 — Present",
    degree: "Software Engineering",
    institution: "1337 UM6P (42 Network)",
    detail:
      "Peer-to-peer systems and software engineering curriculum focused on C/C++, networking, web architecture, and applied machine learning.",
  },
  {
    period: "2021 — 2023",
    degree: "Full-Stack Web Development",
    institution: "ISTA OFPPT",
    detail:
      "Specialized technician diploma covering relational databases, backend services, and modern frontend engineering.",
  },
];
