// components/sections/HeroSection.tsx
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { socialIcons } from "@/components/icons";
import { highlights, profile, socials } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Currently AI Agent Developer at{" "}
            <a
              href="https://testautomate.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline-offset-4 hover:underline"
            >
              TestAutomate
            </a>
          </p>
        </div>

        <div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-lg text-brand sm:text-xl">{profile.role}</p>
        </div>

        <div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {profile.summary}
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-faint">
            <MapPin className="size-4" aria-hidden="true" /> {profile.location}
          </p>
        </div>

        <div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              See my work <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              <Mail className="size-4" aria-hidden="true" /> {profile.email}
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Profiles">
            {socials.map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <li key={s.key}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand/50 hover:text-brand"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.label} className="bg-surface px-5 py-4">
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="font-mono text-2xl font-semibold text-foreground">{h.value}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
