import { stack } from "@/data/stack";
import { cn } from "@/lib/utils";

export default function Stack() {
  return (
    <section id="stack" className="border-y border-white/[.06] bg-s1/50">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-28">
        <p className="section-num mb-3">02 / TECH ARSENAL</p>
        <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.04em] mb-14">
          Structured by capability.
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((cat) => (
            <div key={cat.id} className="card card-hover p-7">
              <div className="mb-5">
                <span className="font-mono text-[11px] tracking-[.15em] text-subtle">
                  {cat.label}
                </span>
              </div>
              <h3 className="font-display font-semibold text-xl mb-6">
                {cat.title}
              </h3>

              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] text-muted">
                        {skill.name}
                      </span>
                    </div>
                    {/* Skill bar — 5 segments */}
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={cn(
                            "h-1 flex-1 rounded-full transition-all",
                            i < skill.level
                              ? cat.accentClass
                              : "bg-white/[.08]",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
