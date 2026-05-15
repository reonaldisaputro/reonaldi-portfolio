export interface SkillItem {
  name: string;
  level: 1 | 2 | 3 | 4 | 5; // bar count
}

export interface StackCategory {
  id: string;
  label: string;
  accentClass: string; // Tailwind color class for the bar
  title: string;
  skills: SkillItem[];
}

export const stack: StackCategory[] = [
  {
    id: "mobile",
    label: "MOBILE",
    accentClass: "bg-accent-2",
    title: "Flutter Core",
    skills: [
      { name: "Flutter / Dart", level: 4 },
      { name: "BLoC / Riverpod", level: 4 },
      { name: "Firebase", level: 3 },
      { name: "REST / GraphQL", level: 4 },
      { name: "Play Store / AppStore", level: 3 },
    ],
  },
  {
    id: "backend",
    label: "BACKEND",
    accentClass: "bg-accent",
    title: "Laravel API",
    skills: [
      { name: "Laravel", level: 4 },
      { name: "Filament Admin", level: 3 },
      { name: "MySQL", level: 4 },
      { name: "REST API Design", level: 4 },
      { name: "Auth / JWT", level: 3 },
    ],
  },
  {
    id: "frontend",
    label: "FRONTEND",
    accentClass: "bg-ink/60",
    title: "Web Interface",
    skills: [
      { name: "Next.js / TS", level: 3 },
      { name: "Tailwind CSS", level: 4 },
      { name: "shadcn/ui", level: 3 },
      { name: "React", level: 3 },
    ],
  },
  {
    id: "infra",
    label: "DEVOPS · WEB3",
    accentClass: "bg-accent-3",
    title: "Infra & Protocol",
    skills: [
      { name: "Docker / Linux", level: 3 },
      { name: "CI/CD", level: 2 },
      { name: "VPS / Nginx", level: 3 },
      { name: "Web3 / Wallet UX", level: 2 },
    ],
  },
];
