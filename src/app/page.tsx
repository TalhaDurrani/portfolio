
"use client";

import React from 'react';
import Hero from '@/components/Hero';
import { motion } from 'framer-motion';
import { Code2, Layers, Cpu, Globe, ArrowRight, ShieldCheck, Zap, Target, Star, Quote } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Hero />

      {/* Authority Section: The Strategic Edge */}
      <section className="py-24 md:py-32 px-6 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-[9px] uppercase tracking-[0.5em] text-primary font-bold">Strategic Architecture</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.1]">
                Bridging Design <br />& <span className="text-gradient">Enterprise Logic.</span>
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              I eliminate the friction between conceptual design and deep infrastructure. By mastering the full technological spectrum, I ensure visual elegance never compromises operational integrity.
            </p>

            <div className="space-y-6">
              {[
                { icon: ShieldCheck, title: "Enterprise-Grade Core", desc: "Data foundations that scale from 1 to 1M users with zero latency." },
                { icon: Zap, title: "Edge Performance", desc: "Optimized deployments with real-world sub-100ms response times." },
                { icon: Target, title: "ERP Orchestration", desc: "Certified Odoo logic integrated directly into high-fidelity frontends." }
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
              Explore capabilities <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          {/* Technical Cards - Compact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] -z-10 rounded-full" />
            {[
              { icon: Code2, label: "Frontend", desc: "Next.js 15, React 19, Motion Systems" },
              { icon: Layers, label: "ERP Core", desc: "Odoo Implementation & Business Logic" },
              { icon: Cpu, label: "Cloud Infra", desc: "Edge Computing, Docker, CI/CD" },
              { icon: Globe, label: "Global Scale", desc: "Multi-territory Tax & Compliance" }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="cyber-glass p-7 rounded-[2rem] border-white/5 flex flex-col gap-5 hover:border-primary/30 hover:scale-[1.02] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:shadow-[0_0_20px_rgba(0,186,242,0.2)] transition-all">
                  <card.icon size={22} />
                </div>
                <div>
                  <h4 className="text-lg font-bold tracking-tight mb-1.5">{card.label}</h4>
                  <p className="text-[11px] text-muted-foreground font-light leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Testimonial Section - The "Blackhole" Hook */}
      <section className="py-24 bg-black/20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-1 text-secondary">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <h3 className="text-3xl font-bold tracking-tighter">Results Driven. <br />Expert Validated.</h3>
              <p className="text-muted-foreground font-light text-sm">
                I don't just write code; I architect systems that drive bottom-line results for global enterprises.
              </p>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { quote: "Talha's ability to bridge complex Odoo logic with a high-end Next.js frontend is unmatched. A strategic asset for any team.", author: "CTO, Global Logistics" },
                { quote: "The architectural depth he brings to the table saved us months of development and ensured a flawless launch.", author: "Product Lead, Nebula Labs" }
              ].map((test, i) => (
                <div key={i} className="p-8 cyber-glass rounded-[2rem] border-white/5 space-y-4">
                  <Quote className="text-primary w-6 h-6 opacity-20" />
                  <p className="text-sm font-light italic leading-relaxed text-muted-foreground">"{test.quote}"</p>
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">{test.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process: The Luminous Lifecycle */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20 max-w-2xl mx-auto space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold">The Engineering Lifecycle</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">Mission Critical Workflow.</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { step: "01", title: "Audit", desc: "Technical deep-dive and business logic mapping." },
              { step: "02", title: "Architecture", desc: "Defining high-fidelity design tokens and schemas." },
              { step: "03", title: "Engineering", desc: "Type-safe, modular development with 100% logic coverage." },
              { step: "04", title: "Optimization", desc: "Performance tuning and global deployment." }
            ].map((phase, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-white/[0.02] absolute -top-10 -left-4 group-hover:text-primary/10 transition-colors pointer-events-none">
                  {phase.step}
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,186,242,0.8)]" />
                  <h4 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{phase.title}</h4>
                  <p className="text-muted-foreground font-light leading-relaxed text-xs">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Callout: Convergence (Optimized Size) */}
      <section className="py-24 px-6 container mx-auto">
        <div className="cyber-glass rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden text-center max-w-3xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-30" />
          <div className="relative z-10 space-y-8">
            <h4 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight">Ready for <br /><span className="text-gradient">Critical Convergence?</span></h4>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/contact" className="h-14 px-10 inline-flex items-center justify-center rounded-full bg-primary text-white font-bold tracking-[0.2em] uppercase text-[9px] hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,186,242,0.4)]">
                Initiate Deployment
              </Link>
              <Link href="/artifacts" className="h-14 px-10 inline-flex items-center justify-center rounded-full cyber-glass border border-white/20 text-white font-bold tracking-[0.2em] uppercase text-[9px] hover:bg-white/5 transition-all">
                View Archive
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
