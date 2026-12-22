import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/lib/data";

export function SkillsSection() {
  return (
    <section id="skills" className="page-section">
      <SectionHeading title="Tech stack" />
      <dl className="ruled stack">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd><ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
