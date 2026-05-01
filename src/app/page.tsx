"use client";

import React from 'react';
import Hero from '@/components/Hero';
import { motion } from 'framer-motion';
import { Code2, Layers, Cpu, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Hero />

      {/* Philosophy Section */}
      <section className="py-32 px-6 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-primary font-bold">The Vision</h2>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              Bridging Complexity <br />With <span className="text-gradient">Elegance.</span>
            </h3>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              I specialize in transforming fragmented business needs into unified, high-performance digital ecosystems. Whether it's a pixel-perfect interface or a multi-country ERP deployment, my focus remains on speed, security, and human-centric design.
            </p>
            <div className="flex gap-4">
              <Link href="/expertise" className="group flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
                Explore Expertise <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Code2, label: "Full Stack", value: "Scalable" },
              { icon: Layers, label: "UI/UX", value: "Immersive" },
              { icon: Cpu, label: "Odoo ERP", value: "Optimized" },
              { icon: Globe, label: "Global", value: "Ready" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="cyber-glass p-8 rounded-3xl border-white/5 flex flex-col items-center text-center gap-4 hover:border-primary/20 transition-all"
              >
                <stat.icon className="text-primary w-8 h-8" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold tracking-tighter">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Callout */}
      <section className="py-24 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-6 text-center">
          <h4 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">Ready to initiate the next phase?</h4>
          <Link href="/contact" className="inline-flex h-14 items-center justify-center px-12 rounded-full bg-primary text-white font-bold tracking-widest uppercase text-xs hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,186,242,0.3)]">
            Start a Deployment
          </Link>
        </div>
      </section>
    </main>
  );
}