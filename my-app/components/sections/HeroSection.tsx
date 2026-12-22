import { ArrowDown, MapPin } from "lucide-react";
import { socialIcons } from "@/components/icons";
import { profile, socials } from "@/lib/data";
import { Signal } from "@/components/signal";

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-labelledby="name">
      <div className="hero-copy">
        <p className="eyebrow location"><MapPin size={15} />{profile.location}</p>
        <h1 id="name">{profile.name}<span>.</span></h1>
        <p className="role">{profile.role}</p>
        <p className="intro">
          I build AI agents for software testing at <a href="#testautomate">TestAutomate</a>.
          For <a href="#apisono-role">Apisono</a>, I compared LLMs and tuned voice agents
          for faster replies on English and Hindi calls.
        </p>
        <div className="hero-actions">
          <a href="#experience" className="button blue-button">View experience <ArrowDown /></a>
          <div className="hero-socials">
            {socials.slice(0, 2).map(({ url, key, name }) => {
              const Icon = socialIcons[key];
              return (
                <a className="inline-link" key={key} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
                  <Icon /> <span>{name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <Signal />
    </section>
  );
}
