import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reonaldi — Flutter Developer & Product Engineer",
  description:
    "Flutter Developer dengan 3+ tahun pengalaman. Mobile apps, web, backend, dan Web3-curious. Available for selected work.",
  keywords: [
    "Flutter",
    "Developer",
    "Mobile",
    "Laravel",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Reonaldi" }],
  openGraph: {
    title: "Reonaldi — Flutter Developer",
    description: "Building reliable mobile products with precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable} scroll-smooth`}
    >
      <body className="bg-canvas text-ink font-body antialiased overflow-x-hidden">
        {/* Protocol grid background */}
        <div
          className="fixed inset-0 -z-10 bg-proto-grid opacity-40"
          style={{ backgroundSize: "56px 56px" }}
          aria-hidden
        />
        {/* Ambient orb */}
        <div
          className="fixed -z-10 pointer-events-none"
          style={{
            top: "-200px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "900px",
            height: "600px",
            background:
              "radial-gradient(ellipse at center, rgba(109,68,255,.15) 0%, rgba(56,189,248,.07) 40%, transparent 70%)",
          }}
          aria-hidden
        />
        {children}
      </body>
    </html>
  );
}
