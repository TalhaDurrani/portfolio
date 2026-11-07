"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { projects } from "@/lib/content";
import { useEffects } from "./Effects";

export default function Artifacts() {
  const [active, setActive] = useState(0);
  const { reduced } = useEffects();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = () => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  };
  const select = (index: number) => {
    cancel();
    setActive((index + projects.length) % projects.length);
  };
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );
  const project = projects[active];
  return (
    <section className="work-section shell work-explorer">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / Selected systems</p>
          <h2>
            Behind the interface.
            <br />
            <em>Beyond the ordinary.</em>
          </h2>
        </div>
        <Link href="/artifacts" className="text-link">
          Enter the project archive <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="work-console">
        <div className="work-console-bar">
          <span>
            <i className="status-dot" /> THE BUILD COLLECTION
          </span>
          <span>WEB / MOBILE / ENTERPRISE</span>
          <span>
            {String(active + 1).padStart(2, "0")} —{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <div className="work-experience">
          <div
            className="work-index"
            role="group"
            aria-label="Choose a project"
          >
            {projects.map((p, i) => (
              <button
                key={p.slug}
                className={`work-choice ${active === i ? "selected" : ""}`}
                onPointerEnter={(e) => {
                  cancel();
                  if (e.pointerType !== "touch")
                    timer.current = setTimeout(() => setActive(i), 120);
                }}
                onPointerLeave={cancel}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                aria-pressed={active === i}
                aria-controls="work-preview"
              >
                <span className="work-choice-number">/{p.sheet}</span>
                <div>
                  <small>{p.discipline}</small>
                  <h3>{p.title}</h3>
                </div>
                <ArrowUpRight size={18} />
              </button>
            ))}
            <div className="work-index-footer">
              <span>
                {projects.length} projects.
                <br />
                Different kinds of possibility.
              </span>
              <div>
                <button
                  aria-label="Previous project"
                  onClick={() => select(active - 1)}
                >
                  <ArrowLeft size={17} />
                </button>
                <button
                  aria-label="Next project"
                  onClick={() => select(active + 1)}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
          <div className={`work-preview theme-${active}`} id="work-preview">
            <div className="work-preview-glow" aria-hidden="true" />
            <div className="work-preview-label">
              <span>INTERFACE STUDY / {project.sheet}</span>
              <span>{project.imageKind}</span>
            </div>
            <div className="product-scenes">
              {projects.map((p, i) => (
                <motion.div
                  key={p.slug}
                  className={`product-scene ${active === i ? "selected" : ""}`}
                  aria-hidden={active !== i}
                  initial={false}
                  animate={{
                    opacity: active === i ? 1 : 0,
                    y: active === i ? 0 : 14,
                    scale: active === i ? 1 : 0.98,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Image src={p.image} alt={`${p.imageKind} of ${p.title}`} fill sizes="(max-width: 900px) 100vw, 60vw" className="project-preview-image" />
                </motion.div>
              ))}
            </div>
            <div className="work-preview-caption">
              <div>
                <span className="eyebrow">{project.discipline}</span>
                <p>{project.description}</p>
                <ul className="tech-list">
                  {project.systems.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <Link
                className="work-case-link"
                href={`/artifacts#${project.slug}`}
                aria-label={`Explore ${project.title}`}
              >
                Explore project <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </div>
        <div className="work-console-bottom">
          <span>
            Scroll the collection · Select a project to explore
          </span>
          <span>Design meets engineering ↗</span>
        </div>
      </div>
    </section>
  );
}
