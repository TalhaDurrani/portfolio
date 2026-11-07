"use client";

import { useEffect, useRef, useState } from "react";
import { useEffects } from "./Effects";

import Link from "next/link";

import { motion } from "motion/react";

import {
  ArrowUpRight,
  Layers,
  Smartphone,
  Bot,
  Code2,
  Workflow,
  PanelsTopLeft,
} from "lucide-react";

import { disciplines, extraSkills } from "@/lib/content";

const icons = [PanelsTopLeft, Smartphone, Code2, Workflow, Bot, Layers];

export default function Expertise({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState(0);
  const { reduced } = useEffects();
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHover = () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const select = (index: number) => {
    cancelHover();
    setActive(index);
  };
  const preview = (index: number, pointerType: string) => {
    cancelHover();
    if (pointerType !== "touch") {
      hoverTimer.current = setTimeout(() => {
        setActive(index);
        hoverTimer.current = null;
      }, 100);
    }
  };
  useEffect(() => () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
  }, []);

  return (
    <section className={`expertise-section ${full ? "atlas" : ""}`}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / Connected capabilities</p>

          <h2>
            Different disciplines.
            <br />
            <em>One connected mind.</em>
          </h2>
        </div>

        {!full && (
          <Link className="text-link" href="/expertise">
            Explore the ecosystem <ArrowUpRight size={16} />
          </Link>
        )}
      </div>

      <div className="constellation-layout">
        <div className="constellation">
          <svg className="connections" viewBox="0 0 600 460" aria-hidden="true">
            <defs>
              <radialGradient id="halo">
                <stop stopColor="#8de6ef" stopOpacity=".15" />

                <stop offset="1" stopColor="#8de6ef" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="300" cy="230" r="210" fill="url(#halo)" />

            <circle cx="300" cy="230" r="145" fill="none" stroke="#ffffff12" />

            <circle cx="300" cy="230" r="205" fill="none" stroke="#ffffff08" />

            {[
              [100, 65],

              [500, 65],

              [100, 230],

              [500, 230],

              [100, 395],

              [500, 395],
            ].map(([x, y], i) => (
              <path
                key={i}

                d={`M300 230 Q${x} 230 ${x} ${y}`}

                className={active === i ? "connection active" : "connection"}
              />
            ))}
          </svg>

          <div className="mind-core glass">
            <span className="brand-mark">t.</span>

            <small>Design × Engineering</small>
          </div>

          {disciplines.map((d, i) => {
            const Icon = icons[i];

            return (
              <button
                key={d.id}

                className={`domain domain-${i} glass ${active === i ? "selected" : ""}`}

                onPointerEnter={(event) => {
                  preview(i, event.pointerType);
                }}
                onPointerLeave={cancelHover}
                onClick={() => select(i)}

                onFocus={() => select(i)}

                aria-pressed={active === i}

                aria-controls={`domain-detail-${i}`}
              >
                <Icon size={20} />

                <span>
                  {d.label}

                  <small>
                    {d.id} / {d.area}
                  </small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="capability-inspector">
          <div className="capability-selectors" role="group" aria-label="Explore skill areas">
            {disciplines.map((d, i) => (
              <button
                key={d.id}
                className={`capability-selector ${active === i ? "selected" : ""}`}
                onPointerEnter={event => preview(i, event.pointerType)}
                onPointerLeave={cancelHover}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                aria-pressed={active === i}
                aria-controls={`domain-detail-${i}`}
              >
                <span className="eyebrow">Domain / {d.id}</span>
                <span>{d.title}</span>
              </button>
            ))}
          </div>
          <div className="capability-stage">
            {disciplines.map((d, i) => (
              <motion.article
                key={d.id}
                id={`domain-detail-${i}`}
                className={`capability-panel glass ${active === i ? "selected" : ""}`}
                aria-hidden={active !== i}
                initial={false}
                animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 6 }}
                transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow">Domain / {d.id}</p>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
                <ul className="tech-list">{d.stack.map(t => <li key={t}>{t}</li>)}</ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <details className="skills-inventory">
        <summary>
          Explore the complete toolkit <span>↗</span>
        </summary>

        <p>{extraSkills.join(" · ")}</p>
      </details>
    </section>
  );
}
