export type CertLevel =
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "NEW"
  | "CONTINUOUS";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  level: CertLevel;
  date: string; // e.g. "2024-11"
  credentialId?: string;
  verifyUrl?: string;
  category: "Mobile" | "Backend" | "Frontend" | "DevOps" | "Cloud" | "Other";
  abbr: string; // 2-3 char untuk avatar card
}

export const certifications: Certification[] = [
  {
    id: "flutter-expert",
    title: "Flutter Development Expert",
    issuer: "Dicoding Indonesia",
    level: "ADVANCED",
    date: "2024-06",
    credentialId: "XXXXXXXXXXXXXX",
    verifyUrl: "https://www.dicoding.com/certificates/",
    category: "Mobile",
    abbr: "DC",
  },
  {
    id: "backend-dev",
    title: "Backend Development",
    issuer: "Dicoding Indonesia",
    level: "INTERMEDIATE",
    date: "2024-03",
    credentialId: "XXXXXXXXXXXXXX",
    verifyUrl: "https://www.dicoding.com/certificates/",
    category: "Backend",
    abbr: "DC",
  },
  {
    id: "devops-fundamentals",
    title: "DevOps Fundamentals",
    issuer: "Dicoding Indonesia",
    level: "NEW",
    date: "2025-01",
    credentialId: "XXXXXXXXXXXXXX",
    verifyUrl: "https://www.dicoding.com/certificates/",
    category: "DevOps",
    abbr: "OPS",
  },
  {
    id: "react-web",
    title: "React Web Development",
    issuer: "Dicoding Indonesia",
    level: "BEGINNER",
    date: "2023-09",
    credentialId: "XXXXXXXXXXXXXX",
    verifyUrl: "https://www.dicoding.com/certificates/",
    category: "Frontend",
    abbr: "DC",
  },
  {
    id: "cloud-practitioner",
    title: "Cloud Practitioner",
    issuer: "Dicoding × AWS",
    level: "INTERMEDIATE",
    date: "2024-08",
    credentialId: "XXXXXXXXXXXXXX",
    verifyUrl: "https://www.dicoding.com/certificates/",
    category: "Cloud",
    abbr: "AWS",
  },
  // Tambah sertifikasi lain di sini
];
