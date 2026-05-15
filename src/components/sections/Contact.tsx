import { siteConfig } from "@/data/site";

export default function Contact() {
  const { contact, email, social } = siteConfig;

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1280px] px-6 md:px-10 pb-28"
    >
      <div className="card relative overflow-hidden p-10 md:p-14">
        {/* Glow blobs */}
        <div
          className="absolute right-0 top-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(109,68,255,.22), transparent 70%)",
            filter: "blur(60px)",
          }}
          aria-hidden
        />
        <div
          className="absolute left-0 bottom-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,.12), transparent 70%)",
            filter: "blur(50px)",
          }}
          aria-hidden
        />

        <div className="relative max-w-[620px]">
          {/* Availability badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-3 pulse-dot" />
            <span className="font-mono text-[11px] text-subtle tracking-[.15em] uppercase">
              {contact.availability}
            </span>
          </div>

          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.04em] leading-[1.05]">
            {contact.headline}
            <br />
            <span className="text-gradient">{contact.subheadline}</span>
          </h2>

          <p className="mt-6 text-muted leading-[1.8] text-[16px]">
            {contact.body}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${email}`}
              className="btn-primary inline-flex h-11 items-center justify-center rounded-2xl px-7 text-sm font-semibold text-white"
            >
              Send Email
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex h-11 items-center justify-center rounded-2xl px-7 text-sm font-medium text-ink"
            >
              LinkedIn
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex h-11 items-center justify-center rounded-2xl px-7 text-sm font-medium text-muted"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
