
"use client";

import React from 'react';
import Hero from '@/components/Hero';
import { motion } from 'framer-motion';
import { Code2, Layers, Cpu, Globe, ArrowRight, ShieldCheck, Zap, Target } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Hero />

      {/* The Hybrid Edge: Technical Depth */}
      <section className="py-24 md:py-32 px-6 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">The Strategic Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.1]">
                Bridging Design <br />& <span className="text-gradient">Enterprise Logic.</span>
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              I eliminate the friction between conceptual design and deep infrastructure. By mastering the full technological spectrum, I ensure visual elegance never compromises operational integrity.
            </p>

            <div className="space-y-6">
              {[
                { icon: ShieldCheck, title: "Architectural Integrity", desc: "Solid data foundations that scale from 1 to 1M users with zero lag." },
                { icon: Zap, title: "Luminous Performance", desc: "Edge-optimized deployments with real-world sub-100ms response times." },
                { icon: Target, title: "Business Precision", desc: "Certified Odoo logic integrated directly into beautiful custom frontends." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold mb-0.5">{item.title}</h4>
                    <p className="text-xs text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/expertise" className="inline-flex items-center gap-3 text-primary font-bold uppercase tracking-[0.2em] text-[10px] group">
              Explore the Full Stack <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] -z-10 rounded-full" />
            {[
              { icon: Code2, label: "Frontend", desc: "Next.js 15, React 19, Motion Architecture" },
              { icon: Layers, label: "ERP Core", desc: "Certified Odoo Implementation & Dev" },
              { icon: Cpu, label: "Infrastructure", desc: "PostgreSQL, Docker, Vercel Edge" },
              { icon: Globe, label: "Global", desc: "Multi-territory Tax & VAT Logic" }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="cyber-glass p-8 rounded-[2rem] border-white/5 flex flex-col gap-6 hover:border-primary/30 hover:scale-[1.02] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:shadow-[0_0_20px_rgba(0,186,242,0.2)] transition-all">
                  <card.icon size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold tracking-tight mb-2">{card.label}</h4>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process: The Luminous Lifecycle */}
      <section className="py-24 bg-primary/5 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20 max-w-2xl mx-auto space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">The Engineering Lifecycle</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">Mission Critical Workflow.</h3>
            <p className="text-lg text-muted-foreground font-light">A precision-tuned process designed for high-availability enterprise deployment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { step: "01", title: "Discovery", desc: "Technical audit and deep business logic mapping." },
              { step: "02", title: "Visual System", desc: "High-fidelity design tokens and system architecture." },
              { step: "03", title: "Engineering", desc: "Modular, type-safe dev with 100% logic coverage." },
              { step: "04", title: "Deployment", desc: "Performance tuning and global infrastructure setup." }
            ].map((phase, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-white/[0.03] absolute -top-10 -left-4 group-hover:text-primary/10 transition-colors pointer-events-none">
                  {phase.step}
                </div>
                <div className="relative z-10 space-y-5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,186,242,0.8)]" />
                  <h4 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{phase.title}</h4>
                  <p className="text-muted-foreground font-light leading-relaxed text-sm">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Callout: Convergence */}
      <section className="py-24 px-6 container mx-auto">
        <div className="cyber-glass rounded-[3rem] p-10 md:p-16 relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-30" />
          <div className="relative z-10 space-y-10">
            <h4 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">Ready for <br /><span className="text-gradient">Critical Convergence?</span></h4>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact" className="h-16 px-12 inline-flex items-center justify-center rounded-full bg-primary text-white font-bold tracking-[0.2em] uppercase text-[10px] hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,186,242,0.4)]">
                Initiate Deployment
              </Link>
              <Link href="/artifacts" className="h-16 px-12 inline-flex items-center justify-center rounded-full cyber-glass border border-white/20 text-white font-bold tracking-[0.2em] uppercase text-[10px] hover:bg-white/5 transition-all">
                View Archive
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
