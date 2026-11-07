// components/sections/ProjectsSection.tsx
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects, takeHomes, type Project } from "@/lib/data";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
            {project.label}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold text-foreground">{project.title}</h3>
        </div>
        <p className="shrink-0 font-mono text-xs text-faint">{project.period}</p>
      </div>

      <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Results">
        {project.metrics.map((m) => (
          <li
            key={m}
            className="rounded-md bg-brand-soft px-2 py-1 font-mono text-xs text-brand"
          >
            {m}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-faint" aria-label="Stack">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
            >
              <GitHubIcon className="size-4" /> View source
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
            >
              <Globe className="size-4" aria-hidden="true" /> Live demo
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 border-y border-border bg-surface/40">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          index="03 / Projects"
          title="Things I've built"
          intro="My own products, research and open source, with the numbers from their repos."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-16 text-lg font-semibold text-foreground">
            Take-home builds and smaller projects
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Short assignments for startup hiring processes, plus side projects.
          </p>
          <ul className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {takeHomes.map((t) => (
              <li key={t.title}>
                <a
                  href={t.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-muted/60 sm:flex-row sm:items-center sm:gap-6"
                >
                  <span className="w-32 shrink-0 font-medium text-foreground">{t.title}</span>
                  <span className="w-52 shrink-0 font-mono text-xs text-faint">{t.context}</span>
                  <span className="flex-1 text-sm text-muted-foreground">{t.description}</span>
                  <ArrowUpRight
                    className="hidden size-4 shrink-0 text-faint transition-colors group-hover:text-brand sm:block"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
