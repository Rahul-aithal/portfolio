/**
 * Label shown on the page -> file in src/logos. Labels without an entry get no
 * icon. A label that is already a file name (job, streaks) works as it is.
 */
const files: Record<string, string> = {
  // Links
  'Résumé': 'resume',
  GitHub: 'github',
  Code: 'github',
  LinkedIn: 'linkedin',
  Medium: 'medium',
  Email: 'email',

  // Stack
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  Go: 'go',
  'C++': 'cplusplus',
  Python: 'python',
  SQL: 'database',
  'React.js': 'react',
  'Next.js': 'nextjs',
  'TanStack Query': 'tanstack',
  'TanStack Table': 'tanstack',
  'Tailwind CSS': 'tailwind',
  'shadcn/ui': 'shadcn',
  'Radix UI': 'radix',
  'Chakra UI': 'chakra',
  'Node.js': 'nodejs',
  Express: 'express',
  NestJS: 'nestjs',
  FastAPI: 'fastapi',
  MongoDB: 'mongodb',
  Redis: 'redis',
  PostgreSQL: 'postgresql',
  Docker: 'docker',
  'AWS EC2': 'aws-ec2',
  Vercel: 'vercel',
  'GitHub Actions': 'github-actions',
  n8n: 'n8n',
  RabbitMQ: 'rabbitmq',
  FFmpeg: 'ffmpeg',
  sqlc: 'database',
  'Drizzle ORM': 'drizzle',
  Baileys: 'whatsapp',
  Prometheus: 'prometheus',
  Grafana: 'grafana',
  'MCP SDK': 'mcp',

  // Names that only appear on projects and jobs
  React: 'react',
  'Next.js 16': 'nextjs',
  'Express.js': 'express',
  'TanStack Start': 'tanstack',
  Tailwind: 'tailwind',
  MinIO: 'minio',
  MCP: 'mcp',
  'Google Calendar API': 'google-calendar',
  PostHog: 'posthog',
};

// Inlined into the HTML at build time.
const svgs = import.meta.glob<string>('../logos/*.svg', { query: '?raw', import: 'default', eager: true });

export const iconFor = (name: string): string | undefined => svgs[`../logos/${files[name] ?? name}.svg`];
