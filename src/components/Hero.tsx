"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  Cpu,
  Zap,
  Layers,
  ChevronRight,
  ShieldCheck,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Hero = () => {
  // Use the provided image for the hero portrait
  const heroImageUrl = "/TalhaDurrani.jpeg";
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="relative min-h-screen flex items-center pt-32 lg:pt-20 overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -left-1/4 w-[60%] h-[60%] bg-primary/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[60%] h-[60%] bg-secondary/5 blur-[120px] rounded-full animate-pulse-slow pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Side: Strategic Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10 lg:pr-12 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-4 cyber-glass px-5 py-2 rounded-full text-[9px] md:text-[10px] tracking-[0.4em] uppercase text-primary border-primary/20 shadow-lg shadow-primary/5">
              <Activity className="w-3 h-3 animate-pulse text-secondary" />
              Strategic Architect 2.0
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-semibold tracking-tighter leading-[0.85] text-white">
                Engineering <br />
                <span className="">Digital Legacy.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                I build high-performance{" "}
                <span className="text-white font-medium border-b border-primary/40 pb-0.5">
                  Next.js Ecosystems
                </span>
                , enterprise{" "}
                <span className="text-white font-medium border-b border-secondary/40 pb-0.5">
                  Odoo Architectures
                </span>
                , and high-impact{" "}
                <span className="text-white font-medium border-b border-primary/40 pb-0.5">
                  WordPress Platforms
                </span>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contact"
                className="h-14 px-10 flex items-center justify-center bg-primary text-white rounded-full font-bold tracking-[0.2em] uppercase text-[9px] shadow-[0_0_30px_rgba(0,186,242,0.4)] hover:scale-105 hover:shadow-primary/60 transition-all group"
              >
                Initiate Contact{" "}
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/artifacts"
                className="h-14 px-10 flex items-center justify-center cyber-glass border border-white/10 text-white rounded-full font-bold tracking-[0.2em] uppercase text-[9px] hover:bg-white/5 transition-all group"
              >
                Analyze Archive{" "}
                <Cpu className="ml-3 w-4 h-4 group-hover:rotate-12 transition-transform text-secondary" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5">
              {[
                {
                  label: "Stability",
                  value: "99.9% Uptime",
                  icon: ShieldCheck,
                },
                { label: "Performance", value: "< 100ms", icon: Zap },
                { label: "Trust", value: "5★ Delivery", icon: Star },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-3 h-3 text-primary/60" />
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">
                      {stat.label}
                    </p>
                  </div>
                  <p className="text-xs md:text-sm font-bold text-white/90">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: The Luminous Artifact (Optimized Size with Cobalt Overlay) */}
          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, scale: 0.95, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative order-1 lg:order-2 w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[520px] mx-auto"
          >
            <div className="relative aspect-[3/4] rounded-[3.5rem]  group shadow-2xl">
              <Image
                src={heroImageUrl}
                alt="Talha Durrani - Digital Architect"
                fill
                className="object-cover  brightness-[0.7] group-hover:brightness-[0.85] grayscale-[20%] group-hover:grayscale-0"
                priority
                data-ai-hint="professional architect"
              />
              {/* Divine Overlay: Cobalt to Transparent */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/10 opacity-60 mix-blend-overlay group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

              {/* Floating Luminous Widgets */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-12 -left-8 cyber-glass p-4 rounded-2xl border-primary/20 backdrop-blur-3xl shadow-xl luminous-glow"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Zap size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-black text-white/40">
                      Efficiency
                    </p>
                    <p className="text-lg font-bold">99.9%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-24 -right-4 cyber-glass p-5 rounded-[2rem] border-secondary/20 backdrop-blur-3xl shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Layers className="text-secondary w-4 h-4" />
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/80">
                      CMS Active
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-1 w-5 bg-secondary/30 rounded-full overflow-hidden"
                      >
                        <motion.div
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                          className="w-full h-full bg-secondary shadow-[0_0_8px_rgba(0,242,186,0.6)]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Aura Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/20 blur-[130px] rounded-full opacity-30 animate-pulse-soft" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
