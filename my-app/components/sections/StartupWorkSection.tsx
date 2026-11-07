// components/sections/StartupWorkSection.tsx
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { startupWork } from "@/lib/data";

const linkClass =
  "inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:text-brand hover:underline";

export function StartupWorkSection() {
  return (
    <section id="startups" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-20 sm:px-6">
      <SectionHeading
        index="02 / Built for startups"
        title="Systems I built for other companies"
        intro="Voice AI I designed and shipped for early-stage startups, separate from my personal projects."
      />
      <div className="space-y-5">
        {startupWork.map((w, i) => (
          <Reveal key={w.company} delay={i * 0.05}>
            <article className="grid gap-6 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand/40 md:grid-cols-[220px_1fr] md:gap-8">
              <div className="md:border-r md:border-border md:pr-6">
                <p className="text-2xl font-semibold tracking-tight text-foreground">{w.company}</p>
                <p className="mt-1 text-sm text-muted-foreground">{w.about}</p>
                <dl className="mt-4 space-y-1 font-mono text-xs text-faint">
                  <div className="flex gap-2">
                    <dt className="sr-only">When</dt>
                    <dd>{w.period}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="sr-only">Time spent</dt>
                    <dd>{w.duration}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{w.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">
                  {w.highlights.map((h) => (
                    <li key={h} className="rounded-md bg-brand-soft px-2 py-1 font-mono text-xs text-brand">
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-faint" aria-label="Stack">
                  {w.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <a href={w.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <GitHubIcon className="size-4" /> View source
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                  {w.live ? (
                    <a href={w.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <Globe className="size-4" aria-hidden="true" /> Live demo
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
