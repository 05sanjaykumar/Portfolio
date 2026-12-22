"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["#experience", "Experience"],
  ["#startups", "Case studies"],
  ["#projects", "Projects"],
  ["#skills", "Stack"],
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a href="#top" className="skip-link">Skip to content</a>
      <nav className="wrap nav-bar" aria-label="Main">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
          <svg width="38" height="34" viewBox="38 49 116 94" fill="currentColor" aria-hidden="true">
            <path d="M117 53H66a22 22 0 0 0 0 44h19a7.5 7.5 0 1 1 0 15H49l-9 15h49l17-30a22 22 0 0 0-21-15H66a7.5 7.5 0 0 1 0-15h43Z" />
            <path d="M115 67h15a20 20 0 0 1 14 34 22 22 0 0 1-14 39H86l8-15h36a8 8 0 0 0 0-16h-26l8-14h18a7 7 0 0 0 0-14h-23Z" />
          </svg>
          Sanjay Builds
        </a>
        <button id="menu-toggle" className="icon-button" aria-expanded={open} aria-label="Toggle menu"
          aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul id="nav-links" data-open={open}>
          {links.map(([href, label]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-button theme-button" aria-label="Toggle light and dark mode"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </button>
          <a href="#contact" className="button dark-button" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight />
          </a>
        </div>
      </nav>
    </header>
  );
}
