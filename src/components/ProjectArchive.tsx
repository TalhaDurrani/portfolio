"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { projects } from "@/lib/content";
export default function ProjectArchive() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const syncHash = () => {
      const index = projects.findIndex(p => `#${p.slug}` === window.location.hash);
      if (index >= 0) setActive(index);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  return (
    <div className="archive-layout compact-archive">
      <aside className="archive-index">
        <p className="eyebrow">Project index / {String(projects.length).padStart(2, "0")}</p>
        <nav className="archive-scroll" aria-label="Project collection">
        {projects.map((p, i) => (
          <a
            href={`#${p.slug}`}
            key={p.slug}
            aria-current={active === i ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              setActive(i);
              window.history.replaceState(null, "", `#${p.slug}`);
            }}
          >
            <small>{p.sheet}</small>
            {p.title}
            <span>↗</span>
          </a>
        ))}
        </nav>
        <div className="archive-stage glass">
          <Image
            src={projects[active].image}
            alt={`${projects[active].imageKind} of ${projects[active].title}`}
            fill
            sizes="35vw"
          />
          <span className="stage-label">{projects[active].discipline}</span>
        </div>
        <p className="small">
          An archive of enterprise systems, product concepts, and digital
          experiences.
        </p>
      </aside>
      <div>
        {projects.filter((_, i) => i === active).map((p) => (
          <article
            className="case-study"
            id={p.slug}
            key={p.slug}
          >
            <div className="case-image">
              <Image
                src={p.image}
                alt={`${p.imageKind} of ${p.title}`}
                fill
                sizes="(max-width: 767px) 100vw, 60vw"
              />
              <span className="project-illustration">{p.imageKind}</span>
            </div>
            <p className="eyebrow">
              {p.sheet} / {p.discipline}
            </p>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <div className="case-spec">
              <strong>{p.spec.value}</strong>
              <span>{p.spec.label}</span>
            </div>
            <ul className="tech-list">
              {p.systems.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="case-actions">
              {[
                ["Live project", p.href],
                ["Repository", p.repo],
              ].map(([label, href]) =>
                href && href !== "#" ? (
                  <a href={href} key={label} target="_blank" rel="noreferrer">
                    {label} ↗
                  </a>
                ) : (
                  <span key={label} aria-disabled="true">
                    {label} <small>Unavailable</small>
                  </span>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
