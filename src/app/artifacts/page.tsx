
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
    description: "A multi-territory logistics orchestration platform handling over $50M in annual transactions. Integrated real-time customs tracking.",
    image: "https://picsum.photos/seed/enterprise/1200/800",
    stack: ["Odoo", "Python", "Docker"],
    icon: Layers,
    metrics: "45% Operational Efficiency"
  },
  {
    title: "Nebula: Cloud OS Interface",
    category: "Product Design / UI",
    description: "A conceptual operating system for web-based distributed computing focused on high-fidelity motion feedback systems.",
    image: "https://picsum.photos/seed/nebula/1200/800",
    stack: ["Three.js", "React", "GSAP"],
    icon: Palette,
    metrics: "< 60 FPS Fluid Animation"
  },
  {
    title: "Vortex Analytics Engine",
    category: "Full-Stack / FinTech",
    description: "Real-time data visualization suite for trading firms. Rendering 10k+ data points per second with sub-ms latency.",
    image: "https://picsum.photos/seed/vortex/1200/800",
    stack: ["TypeScript", "Next.js", "Redis"],
    icon: Code2,
    metrics: "0.8ms Average Latency"
  },
  {
    title: "Lumina Brand System",
    category: "UI Architecture",
    description: "Comprehensive design system for Fintech startups, ensuring visual parity across web, iOS, and Android platforms.",
    image: "https://picsum.photos/seed/lumina/1200/800",
    stack: ["Figma", "Storybook", "React"],
    icon: Globe,
    metrics: "120+ Components"
  }
];

const ArtifactsPage = () => {
  return (
    <main className="pt-32 pb-24 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-24"
        >
          <h1 className="text-[10px] uppercase tracking-[0.5em] text-primary font-bold mb-6">Archive</h1>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-[0.9]">Selected <br /><span className="text-gradient">Artifacts.</span></h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-3xl">
            A portfolio of digital engineering—where structural integrity meets visual refinement. These projects represent the pinnacle of technical orchestration.
          </p>
        </motion.div>

        {/* Project Grid - Resized to 2 columns and more compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx % 2 * 0.1 }}
              className="group cyber-glass rounded-[2rem] overflow-hidden hover:border-primary/30 transition-all duration-700 shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                  data-ai-hint="clean tech dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 cyber-glass px-3 py-1.5 rounded-lg text-[8px] font-bold uppercase tracking-widest text-primary border-primary/20 backdrop-blur-3xl">
                  {project.category}
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <project.icon size={18} />
                  </div>
                  <div className="flex gap-4">
                    <Github className="w-3.5 h-3.5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                    <ExternalLink className="w-3.5 h-3.5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed line-clamp-2">{project.description}</p>
                </div>

                <div className="flex items-center gap-3 py-3 border-y border-white/5">
                  <Target size={12} className="text-secondary" />
                  <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-white/60">Metric: {project.metrics}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[8px] uppercase tracking-widest px-2 py-1 rounded-md bg-white/5 border border-white/5 font-bold text-white/40">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Persuasion Block: Trust & Process */}
        <section className="mt-40 py-24 border-t border-white/5 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-bold tracking-tighter leading-none">Engineered <br />for Performance.</h3>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  Every artifact in this archive went through a rigorous multi-stage validation process. I prioritize scalability, security, and sub-second latency.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { title: "Architectural Integrity", desc: "Data foundations that scale from 1 to 1M users." },
                  { title: "Visual Precision", desc: "Design systems that eliminate brand drift." },
                  { title: "Code Clarity", desc: "Type-safe development for long-term maintenance." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary/20 transition-all">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold tracking-tight">{item.title}</h4>
                      <p className="text-muted-foreground font-light text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-square max-w-sm mx-auto lg:max-w-none lg:w-full">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
              <div className="relative h-full w-full cyber-glass rounded-[3rem] border-white/10 flex items-center justify-center p-10 text-center overflow-hidden">
                 <div className="space-y-6 relative z-10">
                   <Code2 size={48} className="text-primary mx-auto opacity-50" />
                   <h4 className="text-2xl font-bold tracking-tighter">Ready for Your Next Project?</h4>
                   <p className="text-xs text-muted-foreground font-light max-w-xs mx-auto">I am currently accepting select high-impact enterprise projects for Q4 2024.</p>
                   <Link href="/contact" className="inline-flex h-12 items-center justify-center px-10 rounded-full bg-primary text-white font-bold tracking-widest uppercase text-[9px] transition-all hover:scale-105 shadow-lg shadow-primary/20">
                     Initiate Contact
                   </Link>
                 </div>
                 {/* Visual Data Streams */}
                 {[...Array(5)].map((_, i) => (
                   <motion.div 
                    key={i}
                    animate={{ y: [0, 400, 0], opacity: [0, 0.5, 0] }}
                    transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute top-0 w-px h-24 bg-gradient-to-b from-transparent via-primary to-transparent"
                    style={{ left: `${20 * i}%` }}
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
