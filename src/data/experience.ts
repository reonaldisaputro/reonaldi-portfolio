export interface Experience {
  id: string;
  company: string;
  role: string;
  type: "Full-time" | "Freelance" | "Contract" | "Internship";
  startDate: string; // "2022-01"
  endDate?: string; // undefined = "Present"
  description: string;
  highlights?: string[];
  stack: string[];
  badge?: string; // label badge e.g. "Main Job"
  badgeColor?: string; // Tailwind class
}

export const experience: Experience[] = [
  {
    id: "flutter-dev-main",
    company: "Super Future Company",
    role: "Flutter Developer",
    type: "Full-time",
    startDate: "2022-11",
    description:
      "Membangun dan maintain aplikasi mobile enterprise. State management, API integration, UI system, testing, dan release pipeline ke Google Play & App Store.",
    highlights: [
      "Lead pengembangan fitur payment flow",
      "Refactor state management ke BLoC",
      "Setup CI/CD pipeline untuk release automation",
    ],
    stack: ["Flutter", "Dart", "BLoC", "Laravel API", "Firebase"],
    badge: "Main Job",
    badgeColor: "text-accent-3 border-accent-3/20 bg-accent-3/10",
  },
  {
    id: "freelance-web",
    company: "Independent",
    role: "Freelance Web Developer",
    type: "Freelance",
    startDate: "2023-01",
    description:
      "Web development untuk berbagai klien — company profile, dashboard admin, landing page, dan sistem internal. Laravel + Next.js sebagai primary stack.",
    stack: ["Next.js", "Laravel", "TypeScript", "MySQL", "Tailwind"],
    badge: "Side Job",
    badgeColor: "text-accent border-accent/20 bg-accent/10",
  },
];
