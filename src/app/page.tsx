
"use client";

import React from 'react';
import Hero from '@/components/Hero';
import { motion } from 'framer-motion';
import { Code2, Layers, Cpu, Globe, ArrowRight, ShieldCheck, Zap, Target, Search } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Hero />

      {/* Value Proposition: The Hybrid Advantage */}
      <section className="py-32 px-6 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] text-primary font-bold mb-4">Architectural Philosophy</h2>
              <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                Unified <span className="text-gradient">Intelligence.</span>
              </h3>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                Most businesses suffer from "Fragmented Architecture"—where design, frontend, and ERP logic are treated as separate silos. I eliminate this inefficiency by owning the entire technological stack.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: ShieldCheck, text: "Zero Communication Lag: I bridge design and logic directly." },
                  { icon: Target, text: "ROI-Focused Engineering: Every line of code serves a business outcome." },
                  { icon: Zap, text: "High-Frequency Iteration: Rapid prototyping to production deployment." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 text-white/80 font-medium">
                    <item.icon className="w-6 h-6 text-secondary shrink-0" />
                    <span className="text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/expertise" className="group flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-sm">
              Explore Capabilities <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Code2, label: "Frontend Mastery", desc: "Next.js 15, React 19, Framer Motion" },
              { icon: Layers, label: "Business Logic", desc: "Certified Odoo ERP Orchestration" },
              { icon: Cpu, label: "Infrastructure", desc: "PostgreSQL, Docker, Vercel" },
              { icon: Globe, label: "Global Scale", desc: "Multi-currency, Multi-territory" }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="cyber-glass p-8 rounded-3xl border-white/5 flex flex-col gap-6 hover:border-primary/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <card.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold tracking-tight mb-2">{card.label}</h4>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow: The Blueprint */}
      <section className="py-32 bg-primary/5 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs uppercase tracking-[0.5em] text-primary font-bold">The Lifecycle</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Mission Critical Process.</h3>
            <p className="text-xl text-muted-foreground font-light">A precision-tuned workflow designed to take concepts from zero to enterprise-ready deployment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Deep architectural audit and business logic mapping." },
              { step: "02", title: "Prototyping", desc: "High-fidelity visual systems and design tokens." },
              { step: "03", title: "Engineering", desc: "Clean, modular development with 100% test coverage." },
              { step: "04", title: "Optimization", desc: "Fine-tuning performance and global deployment." }
            ].map((phase, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-white/[0.03] absolute -top-8 -left-4 group-hover:text-primary/10 transition-colors">{phase.step}</div>
                <div className="relative z-10 space-y-4">
                  <h4 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">{phase.title}</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me: The Difference */}
      <section className="py-32 container mx-auto px-6">
        <div className="cyber-glass rounded-[4rem] p-12 md:p-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Beyond Just <br />"Developer".</h3>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                I operate at the intersection of executive strategy and technical execution. When you hire me, you aren't just getting an engineer—you're getting an architect who understands the bottom line.
              </p>
              <div className="flex gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-background bg-primary/20 flex items-center justify-center text-[10px] font-bold">
                      <Search size={14} className="text-primary" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-bold text-white/60 self-center">Trusted by 20+ Enterprise Projects</div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "Performance First", desc: "Lighthouse scores below 95 are unacceptable in my production code." },
                { title: "ERP Native", desc: "Seamlessly integrate complex Odoo workflows into beautiful custom frontends." },
                { title: "Motion Architecture", desc: "Interfaces that don't just work—they feel alive and intuitive." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                  <h4 className="text-xl font-bold mb-2 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary" /> {item.title}
                  </h4>
                  <p className="text-muted-foreground font-light text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Callout */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6 text-center space-y-12">
          <h4 className="text-4xl md:text-7xl font-bold tracking-tighter">Ready to Initiate <br />the <span className="text-gradient">Next Phase?</span></h4>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="h-16 px-12 inline-flex items-center justify-center rounded-full bg-primary text-white font-bold tracking-[0.2em] uppercase text-xs hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,186,242,0.3)]">
              Start a Deployment
            </Link>
            <Link href="/artifacts" className="h-16 px-12 inline-flex items-center justify-center rounded-full cyber-glass border border-white/10 text-white font-bold tracking-[0.2em] uppercase text-xs hover:bg-white/5 transition-all">
              View Archive
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
