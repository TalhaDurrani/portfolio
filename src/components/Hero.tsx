"use client";

import Image from "next/image";

import Link from "next/link";

import dynamic from "next/dynamic";

import { useEffect, useRef, useState } from "react";

import { ArrowUpRight, ArrowDown } from "lucide-react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useGSAP } from "@gsap/react";

import { useEffects } from "./Effects";

const Scene = dynamic(() => import("./SculptureScene"), { ssr: false });

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  const progress = useRef(0);

  const { reduced } = useEffects();

  const [eligible, setEligible] = useState(false);

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = matchMedia("(min-width:768px)");

    const update = () => setEligible(media.matches);

    update();

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (reduced) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width:1200px) and (min-height:800px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,

            start: "top top",

            end: "+=80%",

            pin: true,

            scrub: 0.6,

            onUpdate: (self) => {
              progress.current = self.progress;

              window.dispatchEvent(new Event("sculpture-progress"));
            },
          },
        });

        timeline

          .to(".hero-art", { scale: 1.12, xPercent: 8, ease: "none" }, 0)

          .to(".hero-copy", { y: -35, ease: "none" }, 0);
      });

      return () => {
        mm.revert();

        progress.current = 0;
      };
    },

    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section className="hero" ref={root}>
      <div className="hero-orbit" aria-hidden="true" />

      <div className="hero-meta shell">
        <span className="eyebrow">Full Stack Engineer · Sigma Square</span>

        <span className="status-label">
          <i className="status-dot" />
          Available for work
        </span>
      </div>

      <div className="hero-body shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="cyan">Hello, I’m Talha Durrani</span>
          </p>

          <h1>
            Engineering
            <br />
            the <em>extraordinary.</em>
          </h1>

          <p className="hero-description">
            Full Stack Engineer at Sigma Square, building web and mobile
            products with React, Next.js, TypeScript, Supabase, and Odoo.
            Scalable architectures. AI-assisted development.
          </p>

          <div className="hero-actions">
            <Link className="button" href="/artifacts">
              Explore work <ArrowUpRight size={18} />
            </Link>

            <Link className="text-link" href="/contact">
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hero-disciplines">
            <span>Web & mobile</span>

            <span>Multi-tenant systems</span>

            <span>Odoo ERP</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="sculpture-poster" aria-hidden="true">
            <Image
              src="/sculpture-poster.webp"
              alt=""
              width={470}
              height={480}
              className="sculpture-static"
            />
          </div>

          {eligible && !reduced && !failed && (
            <Scene progress={progress} onFailure={() => setFailed(true)} />
          )}

          <div className="portrait glass">
            <Image
              src="/TalhaDurrani.jpeg"

              alt="Talha Durrani"

              width={92}

              height={112}

              priority
            />

            <div>
              Talha Durrani
              <small>
                Full Stack Engineer
                <br />
                Islamabad, PK
              </small>
            </div>

            <span className="portrait-plus">+</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom shell">
        <span className="mono">DESIGN SENSIBILITY. ENGINEERING DEPTH.</span>

        <a href="#artifacts" className="scroll-link">
          Scroll to discover <ArrowDown size={15} />
        </a>

        <span className="mono">01 — 03</span>
      </div>
    </section>
  );
}
