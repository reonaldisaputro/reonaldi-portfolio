import { projects } from "@/data/project";
import { cn } from "@/lib/utils";

const statusColor: Record<string, string> = {
  Shipped: "text-accent-3 border-accent-3/20 bg-accent-3/10",
  Live: "text-accent-2 border-accent-2/20 bg-accent-2/10",
  WIP: "text-accent border-accent/20 bg-accent/10",
  Archived: "text-subtle border-subtle/20 bg-subtle/10",
};

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const [main, ...rest] = featured;

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1280px] px-6 md:px-10 py-28"
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="section-num mb-3">01 / FEATURED WORK</p>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.04em]">
            Projects that ship.
          </h2>
        </div>
        <a
          href="#"
          className="hidden md:inline-flex text-[13px] text-muted hover:text-ink transition font-mono"
        >
          All projects →
        </a>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* ── Featured card (full width) ── */}
        {main && (
          <article className="card card-hover lg:col-span-2 p-7 md:p-9 overflow-hidden">
            <div className="grid md:grid-cols-[1fr_300px] gap-8 items-start">
              <div>
                {/* Meta tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {main.tags?.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                  <span className={cn("tag", statusColor[main.status])}>
                    STATUS: {main.status.toUpperCase()}
                  </span>
                  <span className="tag">{main.year}</span>
                </div>

                <h3 className="font-display font-bold text-[clamp(1.5rem,3vw,2.2rem)] tracking-[-0.035em] leading-tight">
                  {main.title}
                </h3>
                <p className="mt-4 text-muted leading-[1.8] max-w-[500px] text-[15px]">
                  {main.shortDesc}
                </p>

                {/* Impact metrics */}
                {main.metrics && (
                  <div className="mt-8 grid grid-cols-3 gap-4">
                    {main.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-white/[.07] bg-white/[.03] p-4"
                      >
                        <div
                          className={cn(
                            "font-display font-bold text-2xl",
                            `text-${m.color ?? "ink"}`,
                          )}
                        >
                          {m.value}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-subtle">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {main.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-8 flex gap-3">
                  {main.caseStudyUrl && (
                    <a
                      href={main.caseStudyUrl}
                      className="btn-primary inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-semibold text-white"
                    >
                      Case Study
                    </a>
                  )}
                  {main.githubUrl && (
                    <a
                      href={main.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-medium text-muted"
                    >
                      GitHub →
                    </a>
                  )}
                  {main.demoUrl && (
                    <a
                      href={main.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-medium text-muted"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>

              {/* Visual mockup */}
              <div className="hidden md:block rounded-2xl border border-white/[.07] bg-[#08090F] p-5">
                <div className="font-mono text-[11px] text-subtle mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent-3" />
                  {main.id.toUpperCase()}.app
                </div>
                <div className="space-y-3">
                  <div className="h-20 rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/20 border border-white/[.06]" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-12 rounded-xl bg-white/[.04] border border-white/[.06]" />
                    <div className="h-12 rounded-xl bg-white/[.04] border border-white/[.06]" />
                  </div>
                  <div className="h-3 rounded-full bg-white/[.06] w-3/4" />
                  <div className="h-3 rounded-full bg-white/[.04] w-1/2" />
                  <div className="h-3 rounded-full bg-white/[.04] w-5/6" />
                </div>
              </div>
            </div>
          </article>
        )}

        {/* ── Rest of featured cards ── */}
        {rest.map((project) => (
          <article
            key={project.id}
            className="card card-hover p-7 overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags?.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
              <span className={cn("tag", statusColor[project.status])}>
                {project.status.toUpperCase()}
              </span>
            </div>

            <h3 className="font-display font-bold text-2xl tracking-[-0.03em]">
              {project.title}
            </h3>
            <p className="mt-3 text-muted leading-[1.75] text-[15px]">
              {project.shortDesc}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-medium text-muted"
                >
                  GitHub →
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-medium text-muted"
                >
                  Live →
                </a>
              )}
              {project.caseStudyUrl && (
                <a
                  href={project.caseStudyUrl}
                  className="btn-ghost inline-flex h-9 items-center rounded-xl px-5 text-[13px] font-medium text-muted"
                >
                  Case Study →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
