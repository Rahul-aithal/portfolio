import { existsSync } from 'node:fs';

export interface ProfileLink {
  label: string;
  href: string;
}

/** The link appears once this file is in public/. */
const resume = '/Rahul-Aithal-Resume.pdf';

export const profile = {
  name: 'Rahul Aithal',
  handle: 'Rahul-aithal',
  title: 'Full-Stack Developer',
  focus: 'Backend systems, full-stack products, developer tooling, and AI tooling',
  location: 'Bengaluru, India',
  timezone: 'Asia/Kolkata',
  availability:
    'Available for full-time roles and internships in backend, full-stack, or developer tooling.',
  email: 'aithalrahul34@gmail.com',
  education: 'BNMIT CSE · Final Year',
  /** Shown at the top of the page; the summary below is for the Markdown version. */
  headline: 'Final-year CS student in Bengaluru. I build backends and web apps, lately in Go.',
  summary:
    'Final-year computer science student at BNMIT. I mostly build backends and full-stack web apps, and lately I write most of my side projects in Go.',
  links: [
    ...(existsSync(`public${resume}`) ? [{ label: 'Résumé', href: resume }] : []),
    { label: 'GitHub', href: 'https://github.com/Rahul-aithal' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rahul-aithal',
    },
    { label: 'Medium', href: 'https://medium.com/@aithalrahul34' },
    { label: 'Email', href: 'mailto:aithalrahul34@gmail.com' },
  ] satisfies ProfileLink[],
};

export interface Status {
  /** Label in icons.ts, or a file name in src/logos. */
  icon: string;
  /** Shown on the page. */
  short: string;
  /** Used in the Markdown version. */
  full: string;
}

export const currently: Status[] = [
  {
    icon: 'job',
    short: 'Open to full-time roles and internships',
    full: 'Looking for full-time or internship roles in backend, full-stack, or developer tooling.',
  },
  {
    icon: 'Go',
    short: 'Learning Go in depth',
    full: 'Learning Go in depth: concurrency and how the runtime works.',
  },
  { icon: 'MCP', short: 'Building MCP servers', full: 'Building MCP servers and other LLM tooling.' },
  { icon: 'Medium', short: 'Writing now and then', full: 'Writing the occasional post on Medium.' },
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  /** The one line shown on the page; the bullets are for the Markdown version. */
  short: string;
  site: string;
  /** Square company icon in public/. */
  icon: string;
  bullets: string[];
  tags: string[];
}

// Newest role first.
export const experiences: Experience[] = [
  {
    role: 'Frontend Developer Intern',
    company: 'XParth Technologies',
    short: 'Building an admin platform in Next.js. 10+ pages shipped so far.',
    site: 'https://xparth.com',
    icon: '/logos/xparth.png',
    location: 'Remote',
    period: 'Jul 2026 – Present',
    bullets: [
      'Building a Next.js/TypeScript admin platform. Shipped 10+ pages so far.',
      'Built shared components and file import workflows that other screens reuse.',
      'Server state with TanStack Query, UI built on shadcn/ui.',
      'Integrated PostHog analytics to measure feature usage and adoption.',
    ],
    tags: ['Next.js', 'TypeScript', 'TanStack Query', 'shadcn/ui', 'PostHog'],
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'Pragya Cyber Ltd.',
    short: 'Built core modules of a cybersecurity SaaS, from frontend to automation.',
    site: 'https://pragyacyber.com',
    icon: '/logos/pragya-cyber.png',
    location: 'Remote',
    period: 'Feb 2025 – Apr 2026',
    bullets: [
      'Built and maintained core modules of a cybersecurity-focused B2B SaaS platform, contributing across frontend, backend, and automation layers.',
      'Built REST APIs, database integrations and automation workflows with React, TypeScript, NestJS, Express.js, MongoDB and n8n.',
      'Automated repetitive team workflows with n8n.',
    ],
    tags: ['React', 'TypeScript', 'NestJS', 'Express.js', 'MongoDB', 'n8n'],
  },
];

/** The job shown at the top of the page: the first ongoing one, if there is any. */
export const currentJob = experiences.find((job) => job.period.endsWith('Present'));

/**
 * The stack shown on the page: only things a job or project above really uses.
 * The Markdown version lists everything in skillGroups.
 */
export const mainStack: string[][] = [
  ['TypeScript', 'Go', 'Node.js', 'Express', 'NestJS', 'n8n'],
  ['React.js', 'Next.js', 'TanStack Query', 'Tailwind CSS'],
  ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'GitHub Actions'],
];

export interface SkillGroup {
  label: string;
  lines: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', lines: ['JavaScript · TypeScript', 'Go · C++ · Python · SQL'] },
  { label: 'Frontend', lines: ['React.js · Next.js', 'TanStack Query · TanStack Table', 'Tailwind CSS · shadcn/ui · Radix UI · Chakra UI'] },
  { label: 'Backend', lines: ['Node.js · Express', 'NestJS · FastAPI'] },
  { label: 'Databases', lines: ['MongoDB · Redis', 'PostgreSQL'] },
  { label: 'DevOps / Cloud', lines: ['Docker · AWS EC2', 'Vercel · GitHub Actions'] },
  { label: 'Tools', lines: ['n8n · RabbitMQ · FFmpeg', 'sqlc · Drizzle ORM · Baileys', 'Prometheus · Grafana · MCP SDK'] },
];
