"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { MotionConfig } from "motion/react";
const Context = createContext({ reduced: true, toggle: () => {} });
export const useEffects = () => useContext(Context);
export default function Effects({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let saved = false;
      try {
        saved = localStorage.getItem("reduce-effects") === "true";
      } catch {}
      setReduced(media.matches || saved);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.effects = reduced ? "reduced" : "full";
  }, [reduced]);
  useEffect(() => {
    if (reduced) return;
    const context = gsap.context(() => {
      document.querySelectorAll(".project-card").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 35 },
          {
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
      document.querySelectorAll(".strategy-path article").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          onEnter: () => el.classList.add("step-active"),
          onLeaveBack: () => el.classList.remove("step-active"),
        });
      });
    });
    return () => context.revert();
  }, [reduced, pathname]);
  const toggle = () =>
    setReduced((v) => {
      try {
        localStorage.setItem("reduce-effects", String(!v));
      } catch {}
      return !v;
    });
  return (
    <Context.Provider value={{ reduced, toggle }}>
      <MotionConfig reducedMotion={reduced ? "always" : "user"}>
        {children}
      </MotionConfig>
    </Context.Provider>
  );
}
