export type ProjectStatus = "Shipped" | "Live" | "WIP" | "Archived";

export interface Project {
  id: string;
  title: string;
  role: string;
  shortDesc: string;
  problem: string;
  stack: string[];
  result?: string;
  year: number;
  status: ProjectStatus;
  featured: boolean;
  metrics?: { label: string; value: string; color?: string }[];
  demoUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  tags?: string[]; // extra metadata tags
}

export const projects: Project[] = [
  {
    id: "fintech-dashboard",
    title: "Fintech Mobile Dashboard",
    role: "Flutter Developer",
    shortDesc:
      "Aplikasi mobile untuk monitoring transaksi, wallet activity, dan financial insights dengan UI cepat dan readable.",
    problem:
      "User butuh overview real-time transaksi keuangan mereka di mobile tanpa friction.",
    stack: ["Flutter", "Laravel API", "Firebase"],
    result: "5k+ active users, 98% crash-free rate.",
    year: 2025,
    status: "Shipped",
    featured: true,
    metrics: [
      { label: "Crash-free", value: "98%", color: "accent-2" },
      { label: "Avg load", value: "2.3s", color: "accent-3" },
      { label: "Users", value: "5k+", color: "ink" },
    ],
    tags: ["ROLE: Flutter Developer", "STACK: Flutter · Laravel · Firebase"],
    githubUrl: "https://github.com/reonaldi",
    caseStudyUrl: "#",
  },
  {
    id: "portfolio-cms",
    title: "Portfolio CMS System",
    role: "Full-stack Builder",
    shortDesc:
      "Backend ringan untuk mengelola project, sertifikasi, skill, dan konten site via Filament Admin.",
    problem:
      "Perlu sistem CMS sederhana agar bisa update portfolio tanpa hardcode.",
    stack: ["Laravel", "Filament", "MySQL"],
    result: "REST API siap di-consume Next.js portfolio.",
    year: 2025,
    status: "Live",
    featured: true,
    tags: ["ROLE: Full-stack", "CMS: Filament", "API: REST"],
    githubUrl: "https://github.com/reonaldi",
  },
  {
    id: "web3-explorer",
    title: "Web3 Interface Explorer",
    role: "Side Project",
    shortDesc:
      "Dashboard-style dApp interface — wallet connection, transaction feed, protocol metadata.",
    problem:
      "Butuh hands-on experience membangun Web3 UX tanpa template crypto murahan.",
    stack: ["Next.js", "TypeScript", "Wagmi"],
    year: 2025,
    status: "WIP",
    featured: true,
    tags: ["ROLE: Side Project", "Next.js · Web3"],
    githubUrl: "https://github.com/reonaldi",
  },
];
