"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Certs", href: "#certs" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "nav-blur" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between px-6 md:px-10">
        {/* ── Logo ── */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/5 font-display text-sm font-bold text-ink transition group-hover:border-accent/40">
            R
          </span>
          <span className="font-display text-sm font-semibold tracking-tight">
            Reonaldi
            <span className="font-normal text-muted">.dev</span>
          </span>
        </Link>

        {/* ── Desktop links ── */}
        <div className="hidden items-center gap-7 text-[13px] text-muted md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ── Desktop CTA ── */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex h-8 items-center gap-1.5 rounded-xl px-4 text-[13px] font-medium text-muted"
          >
            <GithubIcon />
            GitHub
          </a>
          <a
            href="#contact"
            className="btn-primary inline-flex h-8 items-center rounded-xl px-4 text-[13px] font-semibold text-white"
          >
            Hire Me
          </a>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/5 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={cn(
                "block h-px w-4 bg-muted transition-all duration-200",
                menuOpen && "translate-y-[3px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-4 bg-muted transition-all duration-200",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-px w-4 bg-muted transition-all duration-200",
                menuOpen && "-translate-y-[9px] -rotate-45",
              )}
            />
          </span>
        </button>
      </nav>

      {/* ── Mobile menu ── */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 md:hidden nav-blur border-t border-white/[.06]",
          menuOpen ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm text-muted transition hover:bg-white/[.05] hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 flex gap-2 border-t border-white/[.06] pt-3">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1 inline-flex h-9 items-center justify-center rounded-xl text-[13px] font-medium text-muted"
            >
              GitHub
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary flex-1 inline-flex h-9 items-center justify-center rounded-xl text-[13px] font-semibold text-white"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </header>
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
