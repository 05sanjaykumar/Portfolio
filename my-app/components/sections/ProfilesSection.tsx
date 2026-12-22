import { socialIcons } from "@/components/icons";
import { socials } from "@/lib/data";

export function ProfilesSection() {
  return (
    <ul className="profiles" id="profiles" aria-label="Profiles">
      {socials.map(({ key, name, url }) => {
        const Icon = socialIcons[key];
        return (
          <li key={key}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="inline-link">
              <Icon /> {name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
