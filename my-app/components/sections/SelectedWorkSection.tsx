import { ArrowDownRight } from "lucide-react";
import { CaseStudyButton, LiveAppLink } from "@/components/case-study";
import { GitHubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { WorkArt } from "@/components/work-art";
import { selectedWork } from "@/lib/data";

export function SelectedWorkSection() {
  return (
    <section id="startups" className="work">
      <SectionHeading title="Selected work">
        <a href="#projects" className="inline-link">More projects <ArrowDownRight /></a>
      </SectionHeading>
      <div className="study-grid">
        {selectedWork.map((study) => (
          <article className="study" key={study.id} id={study.id}>
            <WorkArt id={study.id} />
            <div className="study-info">
              <p className="eyebrow">{study.label}<span />{study.period}</p>
              <h3>{study.title}</h3>
              <p className="description">{study.description}</p>
              <ul className="tags" aria-label="Tech stack">
                {study.stack.slice(0, 4).map((name) => <li key={name}>{name}</li>)}
              </ul>
              <div className="study-actions">
                <CaseStudyButton study={study} />
                <LiveAppLink study={study} />
                {study.repo && (
                  <a className="inline-link" href={study.repo} target="_blank" rel="noopener noreferrer"
                    aria-label={`View ${study.title} source on GitHub`}>
                    <GitHubIcon /> Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
