import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[.06] px-6 md:px-10 py-7">
      <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row justify-between gap-3 text-[13px] text-subtle">
        <p className="font-body">
          © {year} {siteConfig.name} — Flutter Developer & Product Engineer
        </p>
        <p className="font-mono text-[11px] tracking-[.1em]">
          NEXT_STEP: connect_to_laravel_api →
        </p>
      </div>
    </footer>
  );
}
