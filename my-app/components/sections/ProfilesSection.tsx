// components/sections/ProfilesSection.tsx
import { ArrowUpRight } from "lucide-react";
import { socialIcons } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { socials } from "@/lib/data";

export function ProfilesSection() {
  return (
    <section id="profiles" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-20 sm:px-6">
      <SectionHeading index="05 / Profiles" title="Find me elsewhere" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((s, i) => {
          const Icon = socialIcons[s.key];
          return (
            <Reveal key={s.key} delay={i * 0.04} className="h-full">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-brand/40"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-foreground transition-colors group-hover:text-brand" />
                  <ArrowUpRight
                    className="size-4 text-faint transition-colors group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-5 font-semibold text-foreground">{s.name}</p>
                <p className="font-mono text-xs text-faint">{s.handle}</p>
                <p className="mt-3 text-sm text-muted-foreground">{s.blurb}</p>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
