// components/sections/SkillsSection.tsx
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/lib/data";

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="04 / Skills" title="What I work with" />
      <Reveal>
        <dl className="divide-y divide-border border-y border-border">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="font-mono text-sm text-faint">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
