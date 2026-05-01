
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Code2, Palette } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: "Enterprise Orchestration Platform",
    category: "Odoo / Full Stack",
    description: "A comprehensive supply chain and financial management system for global retail, featuring real-time analytics and automated logistics pipelines.",
    image: "https://picsum.photos/seed/enterprise/1200/800",
    stack: ["Odoo", "Python", "PostgreSQL", "Next.js"],
    icon: Layers
  },
  {
    title: "Aura: AI-Driven SaaS Interface",
    category: "Design / Full Stack",
    description: "An intelligent project management interface that uses LLMs to predict workload bottlenecks and visualize data flow in real-time liquid canvases.",
    image: "https://picsum.photos/seed/aura/1200/800",
    stack: ["TypeScript", "Three.js", "Tailwind", "OpenAI"],
    icon: Code2
  },
  {
    title: "Minimalist Design System",
    category: "UI/UX Architecture",
    description: "A robust, multi-brand design system used by modern FinTech startups to maintain visual consistency across mobile and desktop applications.",
    image: "https://picsum.photos/seed/minimal/1200/800",
    stack: ["Figma", "React", "Radix UI", "Storybook"],
    icon: Palette
  }
];

const Artifacts = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">Selected Works</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Artifacts of Creation</h3>
        </div>
        <motion.div
          whileHover={{ x: 10 }}
          className="text-primary flex items-center gap-2 cursor-pointer text-sm font-bold tracking-widest uppercase"
        >
          View Archive <ExternalLink className="w-4 h-4" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="group relative flex flex-col lg:flex-row liquid-glass rounded-[2rem] overflow-hidden border-white/5 hover:border-primary/20 transition-all duration-700"
          >
            <div className="relative w-full lg:w-1/2 h-[300px] lg:h-auto overflow-hidden">
              <Image 
                src={project.image} 
                alt={project.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                data-ai-hint="luxury dashboard interface"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B020B]/60 to-transparent" />
            </div>

            <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10">
                  <project.icon className="w-5 h-5" />
                </div>
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium">{project.category}</span>
              </div>
              
              <h4 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6 group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              
              <p className="text-muted-foreground font-light leading-relaxed mb-8 text-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {project.stack.map(tech => (
                  <span key={tech} className="text-[10px] tracking-[0.1em] uppercase px-3 py-1.5 bg-white/5 border border-white/10 rounded-md font-bold text-white/70">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-6 items-center">
                <motion.button 
                  whileHover={{ scale: 1.1, color: "var(--primary)" }}
                  className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> Live Preview
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1, color: "var(--primary)" }}
                  className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all"
                >
                  <Github className="w-4 h-4" /> Repository
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Artifacts;
