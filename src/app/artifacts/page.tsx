
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Code2, Palette, Globe, Target, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: "Global Supply Chain Nexus",
    category: "Odoo / Enterprise",
    description: "A multi-territory logistics orchestration platform handling over $50M in annual transactions. Integrated real-time customs tracking and automated VAT compliance.",
    image: "https://picsum.photos/seed/enterprise/1200/800",
    stack: ["Odoo", "Python", "Docker", "PostgreSQL"],
    icon: Layers,
    metrics: "45% Operational Efficiency Increase"
  },
  {
    title: "Nebula: Cloud OS Interface",
    category: "Product Design / UI",
    description: "A conceptual operating system for web-based distributed computing. Focused on glassmorphism principles and high-fidelity motion feedback systems.",
    image: "https://picsum.photos/seed/nebula/1200/800",
    stack: ["Three.js", "React", "GSAP", "Tailwind"],
    icon: Palette,
    metrics: "< 60 FPS Fluid Animation"
  },
  {
    title: "Vortex Analytics Engine",
    category: "Full-Stack / FinTech",
    description: "Real-time data visualization suite for high-frequency trading firms. Capable of rendering 10k+ data points per second with sub-ms latency.",
    image: "https://picsum.photos/seed/vortex/1200/800",
    stack: ["TypeScript", "Next.js", "Redis", "WebSocket"],
    icon: Code2,
    metrics: "0.8ms Average Latency"
  },
  {
    title: "Lumina Brand System",
    category: "UI Architecture",
    description: "Comprehensive design system for a series of Fintech startups, ensuring visual parity across web, iOS, and Android platforms.",
    image: "https://picsum.photos/seed/lumina/1200/800",
    stack: ["Figma", "Stitches", "Storybook", "React"],
    icon: Globe,
    metrics: "120+ Components Authored"
  }
];

const ArtifactsPage = () => {
  return (
    <main className="pt-32 pb-24 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-32"
        >
          <h1 className="text-xs uppercase tracking-[0.5em] text-primary font-bold mb-6">Archive</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">Selected <br /><span className="text-gradient">Artifacts.</span></h2>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            A portfolio of digital engineering—where structural integrity meets visual refinement. These projects represent the pinnacle of my technical and design orchestration.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx % 2 * 0.2 }}
              className="group cyber-glass rounded-[3rem] overflow-hidden hover:border-primary/30 transition-all duration-700 shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                  data-ai-hint="clean tech dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-6 left-6 cyber-glass px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-primary border-primary/20 backdrop-blur-3xl">
                  {project.category}
                </div>
              </div>
              
              <div className="p-10 md:p-12 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <project.icon size={24} />
                  </div>
                  <div className="flex gap-4">
                    <Github className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                    <ExternalLink className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl font-bold tracking-tighter group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed line-clamp-3">{project.description}</p>
                </div>

                <div className="flex items-center gap-3 py-4 border-y border-white/5">
                  <Target size={16} className="text-secondary" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/60">Core Metric: {project.metrics}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg bg-white/5 border border-white/5 font-bold text-white/60 group-hover:text-white transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section: How we got here */}
        <section className="mt-48 py-32 border-t border-white/5 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Engineered <br />for Results.</h3>
                <p className="text-xl text-muted-foreground font-light leading-relaxed">
                  Every artifact in this archive went through a rigorous multi-stage validation process. I don't believe in "finished"—only "optimized for performance".
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { title: "Architectural Integrity", desc: "Solid data foundations that scale from 1 to 1M users." },
                  { title: "Visual Precision", desc: "Design systems that eliminate brand drift across platforms." },
                  { title: "Code Clarity", desc: "Maintainable, documented, and type-safe development." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold tracking-tight">{item.title}</h4>
                      <p className="text-muted-foreground font-light text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
              <div className="relative h-full w-full cyber-glass rounded-[4rem] border-white/10 flex items-center justify-center p-12 text-center overflow-hidden">
                 <div className="space-y-6 relative z-10">
                   <Code2 size={80} className="text-primary mx-auto opacity-50" />
                   <h4 className="text-3xl font-bold tracking-tighter">Ready to Build Your Artifact?</h4>
                   <Link href="/contact" className="inline-flex h-14 items-center justify-center px-10 rounded-full bg-primary text-white font-bold tracking-widest uppercase text-[10px] transition-all hover:scale-105">
                     Initiate Contact
                   </Link>
                 </div>
                 {/* Visual Data Streams */}
                 {[...Array(6)].map((_, i) => (
                   <motion.div 
                    key={i}
                    animate={{ y: [0, 400, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute top-0 w-px h-32 bg-gradient-to-b from-transparent via-primary to-transparent"
                    style={{ left: `${15 * i}%` }}
                   />
                 ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ArtifactsPage;
