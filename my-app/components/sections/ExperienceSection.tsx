// components/sections/ExperienceSection.tsx
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="01 / Experience" title="Where I work" />
      <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-8">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <span
              className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full ring-4 ring-background sm:-left-[37px] ${
                i === 0 ? "bg-brand" : "bg-faint"
              }`}
              aria-hidden="true"
            />
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  {job.role}{" "}
                  <span className="text-muted-foreground">·</span>{" "}
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-foreground underline-offset-4 hover:text-brand hover:underline"
                  >
                    {job.company}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </h3>
                <p className="font-mono text-xs text-faint">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-faint">{job.type}</p>
              <ul className="mt-3 space-y-2">
                {job.points.map((p) => (
                  <li key={p} className="max-w-3xl leading-relaxed text-muted-foreground">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
