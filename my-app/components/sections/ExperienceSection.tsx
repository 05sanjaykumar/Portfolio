import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

function ExperienceLink({ href, label, detail = false }: { href: string; label: string; detail?: boolean }) {
  const external = href.startsWith("https://");
  return (
    <a
      className={detail ? "inline-link job-detail" : "inline-link"}
      href={href}
      aria-label={!external && !detail ? `${label} projects` : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {label} {external ? <ArrowUpRight /> : <ArrowDownRight />}
    </a>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="page-section">
      <SectionHeading title="Experience" />
      <ol className="experience ruled">
        {experience.map((job) => (
          <li key={job.id} id={job.id}>
            <div className="job-meta">
              <h3><ExperienceLink href={job.companyUrl} label={job.company} /></h3>
              <p className="job-role">{job.role}</p>
              <p className="job-type">{job.type}</p>
              <p className={job.current ? "period current" : "period"}>{job.period}</p>
              {job.detail && <ExperienceLink {...job.detail} detail />}
            </div>
            <ul className="job-description">
              {job.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="recognition">Shortlisted for Entrepreneur First, Bangalore · Fall 2026</p>
    </section>
  );
}
