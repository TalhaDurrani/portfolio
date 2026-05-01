"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Code2, Palette, Globe } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: "Global Supply Chain Nexus",
    category: "Odoo / Enterprise",
    description: "A multi-territory logistics orchestration platform handling over $50M in annual transactions. Integrated real-time customs tracking and automated VAT compliance.",
    image: "https://picsum.photos/seed/enterprise/1200/800",
    stack: ["Odoo", "Python", "Docker", "PostgreSQL"],
    icon: Layers
  },
  {
    title: "Nebula: Cloud OS Interface",
    category: "Product Design",
    description: "A conceptual operating system for web-based distributed computing. Focused on glassmorphism principles and high-fidelity motion feedback systems.",
    image: "https://picsum.photos/seed/nebula/1200/800",
    stack: ["Three.js", "React", "GSAP", "Tailwind"],
    icon: Palette
  },
  {
    title: "Vortex Analytics Engine",
    category: "Full-Stack Dev",
    description: "Real-time data visualization suite for high-frequency trading firms. Capable of rendering 10k+ data points per second with sub-ms latency.",
    image: "https://picsum.photos/seed/vortex/1200/800",
    stack: ["TypeScript", "Next.js", "Redis", "WebSocket"],
    icon: Code2
  },
  {
    title: "Lumina Brand System",
    category: "UI Architecture",
    description: "Comprehensive design system for a series of Fintech startups, ensuring visual parity across web, iOS, and Android platforms.",
    image: "https://picsum.photos/seed/lumina/1200/800",
    stack: ["Figma", "Stitches", "Storybook", "React"],
    icon: Globe
  }
];

const ArtifactsPage = () => {
  return (
    <main className="pt-32 pb-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-24"
        >
          <h1 className="text-xs uppercase tracking-[0.5em] text-primary font-bold mb-6">Archive</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">Selected <br /><span className="text-gradient">Artifacts.</span></h2>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            A portfolio of digital engineering—where structural integrity meets visual refinement across varied industries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx % 2 * 0.2 }}
              className="group cyber-glass rounded-[2.5rem] overflow-hidden hover:border-primary/30 transition-all duration-700"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                  data-ai-hint="clean modern tech dashboard"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>
              
              <div className="p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <project.icon size={20} />
                    </div>
                    <span className="text-xs uppercase tracking-widest font-bold text-muted-foreground">{project.category}</span>
                  </div>
                  <div className="flex gap-4">
                    <Github className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                    <ExternalLink className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                  </div>
                </div>

                <h3 className="text-3xl font-bold tracking-tighter group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed line-clamp-2">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-md bg-white/5 border border-white/5 font-bold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ArtifactsPage;