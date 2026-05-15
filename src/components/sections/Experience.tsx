import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

function formatDate(dateStr: string) {
  const [year, month] = dateStr.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/[.06]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-28">
        <p className="section-num mb-3">04 / JOURNEY</p>
        <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.04em] mb-14">
          Where I&apos;ve built things.
        </h2>

        <div className="space-y-0">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="group flex flex-col md:flex-row gap-6 py-8 border-t border-white/[.06] hover:bg-white/[.02] transition-colors rounded-2xl px-3 -mx-3"
            >
              {/* Date */}
              <div className="md:w-52 shrink-0 pt-0.5">
                <span className="font-mono text-[11px] text-subtle">
                  {formatDate(exp.startDate)} —{" "}
                  {exp.endDate ? formatDate(exp.endDate) : "Present"}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="font-display font-semibold text-xl tracking-[-0.02em]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-muted text-[14px]">
                      {exp.company} · {exp.type}
                    </p>
                  </div>
                  {exp.badge && (
                    <span className={cn("tag shrink-0", exp.badgeColor)}>
                      {exp.badge}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-muted leading-[1.75] text-[15px] max-w-[600px]">
                  {exp.description}
                </p>

                {/* Highlights */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-[14px] text-muted"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
