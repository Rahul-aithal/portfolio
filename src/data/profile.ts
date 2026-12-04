export interface ProfileLink {
  label: string;
  href: string;
}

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
  summary:
    'Final-year computer science student at BNMIT. I mostly build backends and full-stack web apps, and lately I write most of my side projects in Go. Right now I\'m a frontend intern at XParth Technologies.',
  links: [
    { label: 'GitHub', href: 'https://github.com/Rahul-aithal' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rahul-aithal',
    },
    { label: 'Medium', href: 'https://medium.com/@aithalrahul34' },
    { label: 'Email', href: 'mailto:aithalrahul34@gmail.com' },
  ] satisfies ProfileLink[],
};

// Add or remove lines here without changing the rendered page or agent brief.
export const currently: string[] = [
      'Looking for full-time or internship roles in backend, full-stack, or developer tooling.',
  'Learning Go in depth: concurrency and how the runtime works.',
  'Building MCP servers and other LLM tooling.',
  'Writing the occasional post on Medium.',
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

// Newest role first.
export const experiences: Experience[] = [
  {
    role: 'Frontend Developer Intern',
    company: 'XParth Technologies',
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
