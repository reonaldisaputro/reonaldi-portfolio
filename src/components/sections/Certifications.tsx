import { certifications } from "@/data/certifications";
import { cn } from "@/lib/utils";

const levelColor: Record<string, string> = {
  ADVANCED: "text-accent-3 border-accent-3/20 bg-accent-3/10",
  INTERMEDIATE: "text-accent border-accent/20 bg-accent/10",
  NEW: "text-accent-3 border-accent-3/20 bg-accent-3/10",
  BEGINNER: "text-subtle border-subtle/20 bg-subtle/10",
  CONTINUOUS: "text-accent-2 border-accent-2/20 bg-accent-2/10",
};

export default function Certifications() {
  // Show max 5, rest behind "View all"
  const visible = certifications.slice(0, 5);
  const remaining = certifications.length - visible.length;

  return (
    <section id="certs" className="mx-auto max-w-[1280px] px-6 md:px-10 py-28">
      {/* Header */}
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="section-num mb-3">03 / CREDENTIALS</p>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.04em]">
            Proof, not decoration.
          </h2>
        </div>
        <a
          href="https://www.dicoding.com/users/reonaldisaputro/academies"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex text-[13px] text-muted hover:text-ink transition font-mono"
        >
          Verify at Dicoding →
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert) => (
          <div key={cert.id} className="card card-hover p-7">
            {/* Top row */}
            <div className="flex items-start justify-between mb-6">
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/[.08] bg-white/[.04] font-mono text-xs font-medium">
                {cert.abbr}
              </div>
              <span className={cn("tag", levelColor[cert.level])}>
                {cert.level}
              </span>
            </div>

            <h3 className="font-display font-semibold text-[1.1rem] tracking-[-0.02em] leading-snug">
              {cert.title}
            </h3>
            <p className="mt-2 text-[14px] text-muted">{cert.issuer}</p>

            <hr
              className="my-5 border-none border-t border-white/[.06]"
              style={{ borderTop: "1px solid rgba(255,255,255,.06)" }}
            />

            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-subtle">
                {cert.credentialId ? `ID: ${cert.credentialId}` : cert.date}
              </span>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-accent-2 hover:underline"
                >
                  Verify →
                </a>
              )}
            </div>
          </div>
        ))}

        {/* "+N more" card */}
        {remaining > 0 && (
          <div className="card flex flex-col items-center justify-center p-7 text-center min-h-[180px] opacity-60 hover:opacity-100 transition cursor-pointer">
            <div className="font-display font-bold text-4xl text-muted mb-3">
              +{remaining}
            </div>
            <div className="font-mono text-[12px] text-subtle tracking-[.1em]">
              MORE CERTIFICATIONS
            </div>
            <a
              href="https://www.dicoding.com/users/reonaldisaputro/academies"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 font-mono text-[12px] text-accent-2 hover:underline"
            >
              View all →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
