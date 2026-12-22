"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/data";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export function ProjectsSection() {
  const [category, setCategory] = useState("All");
  const visible = projects.filter((item) => category === "All" || item.category === category);

  return (
    <section id="projects" className="page-section">
      <SectionHeading title="More projects">
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((name) => (
            <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
      </SectionHeading>
      <span role="status" className="sr-only">{visible.length} projects</span>
      <ul className="ruled projects">
        {visible.map(({ title, repo, context, description }) => (
          <li key={title}>
            <div>
              <h3><a href={repo} target="_blank" rel="noopener noreferrer">{title} <ArrowUpRight /></a></h3>
              <p className="project-context">{context}</p>
            </div>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
