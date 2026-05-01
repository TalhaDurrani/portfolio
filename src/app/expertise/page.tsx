"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Code2, Layers, Figma, Database, TrendingUp, Shield, Zap, Search } from 'lucide-react';

const ExpertisePage = () => {
  const categories = [
    {
      title: "UI/UX Engineering",
      icon: Palette,
      description: "Moving beyond 'pretty' to 'functional art'. I architect design systems that balance aesthetic brilliance with cognitive efficiency.",
      skills: ["Behavioral Psychology", "Design Token Systems", "Motion Choreography", "Accessibility (WCAG)", "Prototyping"],
      tools: ["Figma", "Adobe CC", "Framer", "Spline (3D)"]
    },
    {
      title: "Full-Stack Ecosystems",
      icon: Code2,
      description: "Developing resilient backends and blazing-fast frontends. My code is built for high load, zero downtime, and absolute clarity.",
      skills: ["Next.js & React", "TypeScript Mastery", "Node.js Architecture", "PostgreSQL & Redis", "Cloud Infrastructure"],
      tools: ["Docker", "AWS / Vercel", "Kubernetes", "GraphQL"]
    },
    {
      title: "Odoo ERP Architecture",
      icon: Layers,
      description: "Certified expertise in business optimization. I don't just implement Odoo; I orchestrate business workflows that save thousands of hours.",
      skills: ["Financial Workflows", "Supply Chain Automation", "Custom Module Dev", "API Integration", "Business Intelligence"],
      tools: ["Python", "Odoo Enterprise", "PostgreSQL", "JavaScript (OWL)"]
    }
  ];

  return (
    <main className="pt-32 pb-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-24"
        >
          <h1 className="text-xs uppercase tracking-[0.5em] text-primary font-bold mb-6">Capabilities</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">The Skill <br /><span className="text-gradient">Spectrum.</span></h2>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            A comprehensive suite of technical proficiencies designed to handle the most demanding digital challenges of the modern enterprise.
          </p>
        </motion.div>

        <div className="space-y-32">
          {categories.map((cat, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8 sticky top-32"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <cat.icon size={32} />
                </div>
                <h3 className="text-4xl font-bold tracking-tighter">{cat.title}</h3>
                <p className="text-xl text-muted-foreground leading-relaxed">{cat.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  {cat.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-3 text-sm text-white/70 font-medium">
                      <Zap className="w-3 h-3 text-primary" /> {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="cyber-glass rounded-[3rem] p-12 border-white/5 hover:border-primary/20 transition-colors"
              >
                <h4 className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-bold mb-8">Primary Stack</h4>
                <div className="grid grid-cols-2 gap-6">
                  {cat.tools.map(tool => (
                    <div key={tool} className="flex flex-col gap-2 p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all">
                      <span className="text-lg font-bold tracking-tight">{tool}</span>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-8 rounded-3xl bg-secondary/5 border border-secondary/10">
                  <div className="flex items-center gap-3 text-secondary mb-4">
                    <Shield className="w-5 h-5" />
                    <span className="text-xs uppercase tracking-widest font-bold">Industry Standard</span>
                  </div>
                  <p className="text-sm text-muted-foreground italic leading-relaxed">
                    All tools and methodologies are kept current with the latest security patches and performance optimizations as of Q4 2024.
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ExpertisePage;