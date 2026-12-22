"use client";

import { useRef } from "react";
import { ArrowUpRight, PlayCircle, X } from "lucide-react";
import { GitHubIcon } from "./icons";
import type { CaseStudy } from "@/lib/data";

export function LiveAppLink({ study }: { study: CaseStudy }) {
  if (!study.liveUrl) return null;

  return (
    <a
      className="inline-link"
      href={study.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${study.title} live app (sign-in required)`}
      title="Sign-in required"
    >
      Live app <ArrowUpRight />
    </a>
  );
}

export function CaseStudyButton({ study }: { study: CaseStudy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { id, title, period, label, description, stack, sections, repo, video } = study;

  return (
    <>
      <button
        className="inline-link study-link"
        aria-haspopup="dialog"
        aria-label={`Read ${title} case study`}
        onClick={() => dialog.current?.showModal()}
      >
        Read case study <ArrowUpRight />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onClose={() => dialog.current?.scrollTo(0, 0)}
      >
        <div className="study-detail">
          <header>
            <p className="eyebrow">{label} · {period}</p>
            <button className="icon-button" aria-label="Close case study" onClick={() => dialog.current?.close()}><X /></button>
          </header>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{description}</p>
          {sections.map(({ heading, body }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <p>{body}</p>
            </div>
          ))}
          <ul className="tags">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
          {(study.liveUrl || repo || video) && (
            <div className="study-actions">
              <LiveAppLink study={study} />
              {repo && <a href={repo} className="inline-link" target="_blank" rel="noopener noreferrer"><GitHubIcon /> View source</a>}
              {video && <a href={video} className="inline-link" target="_blank" rel="noopener noreferrer"><PlayCircle /> Watch demo</a>}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
