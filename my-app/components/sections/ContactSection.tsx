import { ArrowUpRight, Calendar } from "lucide-react";
import { profile } from "@/lib/data";
import { ProfilesSection } from "./ProfilesSection";

export function ContactSection() {
  return (
    <section id="contact" className="contact">
      <h2>Let’s talk<span>.</span></h2>
      <div className="contact-links">
        <a className="inline-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
        <a className="button dark-button" href={profile.calendly} target="_blank" rel="noopener noreferrer">
          <Calendar /> Book a 30-min call
        </a>
      </div>
      <ProfilesSection />
    </section>
  );
}
