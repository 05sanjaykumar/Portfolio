// components/sections/NavBar.tsx
import Link from "next/link";
import { GitHubIcon } from "@/components/icons";
import { socials } from "@/lib/data";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#startups", label: "Startup work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#profiles", label: "Profiles" },
];

export function NavBar() {
  const github = socials.find((s) => s.key === "github")!;
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-foreground"
          aria-label="Back to top"
        >
          sanjay<span className="text-brand">.builds</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
          </a>
          <a
            href="#contact"
            className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
