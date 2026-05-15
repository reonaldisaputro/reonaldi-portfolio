import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Hero() {
  const { hero, metrics, social, email } = siteConfig;

  return (
    <section className="relative mx-auto max-w-[1280px] px-6 md:px-10 pt-24 pb-32">
      {/* ── Eyebrow ── */}
      <div className="fade-up flex items-center gap-3 mb-10">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-3 pulse-dot" />
        <span className="section-num tracking-[.18em]">{hero.eyebrow}</span>
      </div>

      {/* ── Headline ── */}
      <h1 className="fade-up delay-1 font-display font-bold leading-[.92] tracking-[-0.04em] text-[clamp(3rem,8vw,6.5rem)] max-w-[900px]">
        {hero.headline[0]}
        <br />
        <span className="text-gradient">{hero.headline[1]}</span>
        <br />
        {hero.headline[2]}
      </h1>

      {/* ── Subheadline ── */}
      <p className="fade-up delay-2 mt-8 max-w-[540px] text-[17px] leading-[1.75] text-muted font-light">
        {hero.subheadline}
      </p>

      {/* ── CTAs ── */}
      <div className="fade-up delay-3 mt-10 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="btn-primary inline-flex h-11 items-center rounded-2xl px-6 text-sm font-semibold text-white"
        >
          View Projects
        </a>
        <a
          href="#certs"
          className="btn-ghost inline-flex h-11 items-center rounded-2xl px-6 text-sm font-medium text-ink"
        >
          Explore Credentials
        </a>
        <a
          href={siteConfig.resumeUrl}
          className="btn-ghost inline-flex h-11 items-center rounded-2xl px-6 text-sm font-medium text-muted"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download CV
        </a>
      </div>

      {/* ── Metrics grid ── */}
      <div className="fade-up delay-4 mt-20 grid grid-cols-2 sm:grid-cols-4 border border-white/[.07] rounded-3xl overflow-hidden">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={[
              "bg-s1 px-8 py-7",
              i > 0 ? "border-l border-white/[.05]" : "",
            ].join(" ")}
          >
            <div className="font-display font-bold text-4xl tracking-tight">
              {m.value}
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-subtle tracking-[.12em] uppercase">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* ── Social quick links ── */}
      <div className="fade-up delay-5 mt-8 flex items-center gap-5 text-[13px] text-subtle">
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 transition hover:text-ink"
        >
          <GithubIcon />
          reonaldisaputro
        </a>
        <span className="h-3 w-px bg-white/10" />
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 transition hover:text-ink"
        >
          <LinkedinIcon />
          LinkedIn
        </a>
        <span className="h-3 w-px bg-white/10" />
        <a href={`mailto:${email}`} className="transition hover:text-ink">
          {email}
        </a>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
