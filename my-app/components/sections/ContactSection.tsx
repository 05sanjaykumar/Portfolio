// components/sections/ContactSection.tsx
import { Calendar, Mail } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="relative mx-auto max-w-5xl overflow-hidden px-4 py-24 sm:px-6">
        <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <Reveal className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">06 / Contact</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Building something with AI agents or voice? Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Email is the fastest way to reach me, or book a call below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" aria-hidden="true" /> {profile.email}
            </a>
            <a
              href={profile.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              <Calendar className="size-4" aria-hidden="true" /> Book a 30-min call
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
