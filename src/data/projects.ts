export interface ProjectLink {
  label: string;
  href: string;
  /** File in src/logos, for a project that has its own icon. */
  icon?: string;
}

export interface Project {
  /** Build order — NOT the display order below. Not shown on the page. */
  num: string;
  name: string;
  /** Accent for the play bar, and the glow behind the big projects. */
  color: string;
  /** Marked "latest" in the agent brief. Only set this on one project at a time. */
  featured?: boolean;
  /** The recording is mostly white: tone it down so it doesn't glare. */
  bright?: boolean;
  /** The one line shown on the page. */
  short: string;
  /** One line on the hard part. Shown only on the big projects. */
  detail?: string;
  /** The full story, for the Markdown version of the page. */
  story: string;
  tags: string[];
  links?: ProjectLink[];
}

/**
 * The order here is the order on the page. The first three get the big screen,
 * so keep the ones that read well at a glance there. `num` is separate and just
 * tracks build order.
 *
 * To add a project: paste a new object where it should appear, bump `num`, and
 * move `featured: true` onto it (remove it from whichever one had it before).
 */
export const projects: Project[] = [
  {
    num: "08",
    name: "Lanchat",
    color: "#4cc3ff",
    short: "Terminal chat for everyone on the same Wi-Fi. No server.",
    detail: "Laptops find each other and connect directly. Rooms are encrypted with AES-256.",
    story:
      "Terminal chat for whoever is on the same Wi-Fi, with no server and no setup. Peers find each other over UDP broadcast, falling back to probing the subnet directly on networks that filter it, then connect directly. Password-protected rooms are encrypted with AES-256-GCM. Made for passing code snippets, tokens and files across a room.",
    tags: ["Go", "UDP", "P2P", "AES-256-GCM", "TUI"],
    links: [
      { label: "Site", href: "https://lanchat.devaithal.tech", icon: "lanchat" },
      { label: "Code", href: "https://github.com/Rahul-aithal/lanchat" },
    ],
  },
  {
    num: "07",
    name: "Streaks",
    color: "#3ddc84",
    short: "A habit tracker that does some of the checking for me.",
    detail: "One Go binary and Postgres. My GitHub activity ticks off the coding habit by itself.",
    featured: true,
    story:
      "A habit and daily-task tracker that checks some of the work for me. One Go binary with Postgres behind it computes streaks from check-ins, snapshots Google Tasks daily, and lets GitHub activity tick off the coding habit by itself. Finished tasks earn points I can spend to rescue a missed day.",
    tags: ["Go", "PostgreSQL", "React", "TanStack Start", "Tailwind", "Google OAuth"],
    links: [
      { label: "Live (invite only)", href: "https://streaks.devaithal.tech", icon: "streaks" },
      { label: "Code", href: "https://github.com/Rahul-aithal/streaks" },
    ],
  },
  {
    num: "06",
    name: "Vaultr",
    color: "#ff9f5a",
    bright: true,
    short: "File sharing with expiring links and download limits.",
    detail: "Files live in MinIO, with a dashboard for shared links and download stats.",
    story:
      "A file-sharing platform with GitHub OAuth, expiring links, download limits and a live dashboard, backed by MinIO object storage. Eight versioned releases so far.",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "Radix UI", "PostgreSQL", "Drizzle ORM", "MinIO", "Docker", "GitHub Actions"],
    links: [
      { label: "Code", href: "https://github.com/Rahul-aithal/vaultr" },
    ],
  },
  {
    num: "01",
    name: "InkWell",
    color: "#b79cff",
    short: "A place to write and share stories.",
    detail: "Notifications run as a separate service, so if it goes down the app keeps working.",
    story:
      "A storytelling platform I built to learn how real-time systems work. RabbitMQ handles async notifications, Cloudinary stores media, and auth is JWT-based.",
    tags: ["Node.js", "Express", "MongoDB", "RabbitMQ", "React", "Docker"],
    links: [
      { label: "Live", href: "https://ink-well-client.vercel.app/", icon: "inkwell" },
      {
        label: "Code",
        href: "https://github.com/Rahul-aithal/Ink-well-client",
      },
    ],
  },
  {
    num: "04",
    name: "EventMCP",
    color: "#7c9cff",
    short: "Google Calendar for any MCP client.",
    story:
      "A Google Calendar MCP server written in Go, built during exam season when I needed it most. Any MCP client can add, list and delete events. Handles OAuth2 with persisted refresh tokens and typed tool definitions. Three releases so far.",
    tags: ["Go", "MCP", "Google Calendar API", "OAuth2", "stdio transport"],
    links: [
      { label: "Code", href: "https://github.com/Rahul-aithal/EventMCP" },
    ],
  },
  {
    num: "05",
    name: "WhatsApp Newsletter Bot",
    color: "#2dd4bf",
    short: "Post once, reach every WhatsApp group.",
    story:
      "A Node.js/TypeScript bot built on Baileys that posts formatted newsletters to WhatsApp groups through a REST API, so nobody has to paste them in by hand.",
    tags: ["Node.js", "TypeScript", "Baileys", "REST API"],
    links: [
      {
        label: "Code",
        href: "https://github.com/Rahul-aithal/WA_Newslatter_Bot",
      },
    ],
  },
  {
    num: "02",
    name: "HashVault LMS",
    color: "#ff7eb6",
    short: "A learning platform with adaptive video streaming.",
    story:
      "A learning platform I built to understand video streaming: HLS adaptive streaming, Redis caching and auth. Most of the work went into keeping it stable under concurrent load.",
    tags: ["Node.js", "Redis", "HLS", "MongoDB", "Docker"],
  },
  {
    num: "03",
    name: "ThumbPicker",
    color: "#ff8a5c",
    bright: true,
    short: "Finds a thumbnail inside any video.",
    story:
      "My first real Go project. It started as a CLI that wraps FFmpeg to pull frames out of videos and grew into a web service with PostgreSQL (via sqlc) and server-rendered pages using templ.",
    tags: ["Go", "FFmpeg", "PostgreSQL", "sqlc", "templ", "HTTP"],
    links: [
      { label: "Code", href: "https://github.com/Rahul-aithal/ThumbPicker" },
    ],
  },
];
