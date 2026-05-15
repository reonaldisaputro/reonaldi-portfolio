import type { Config } from "tailwindcss";

// Tailwind v4: theme tokens defined in globals.css via @theme {}
// This file only needed for content paths & plugins
const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx}"],
};

export default config;
