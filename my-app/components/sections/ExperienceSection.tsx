import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="page-section">
      <SectionHeading title="Experience" />
      <ol className="experience ruled">
        {experience.map((job) => (
          <li key={job.id} id={job.id}>
            <div className="job-meta">
              <h3>
                <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                  {job.company} <ArrowUpRight />
                </a>
              </h3>
              <p className="job-role">{job.role}</p>
              <p className="job-type">{job.type}</p>
              <p className={job.current ? "period current" : "period"}>{job.period}</p>
              {job.detail && (
                <a href={job.detail} className="inline-link job-detail">
                  Project details <ArrowDownRight />
                </a>
              )}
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
