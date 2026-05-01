
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Code2, Layers, Figma, Database, TrendingUp, Shield, Zap, Search, Globe, Layout, Smartphone } from 'lucide-react';

const ExpertisePage = () => {
  const categories = [
    {
      title: "UI/UX Engineering",
      icon: Layout,
      description: "Moving beyond 'pretty' to 'functional art'. I architect design systems that balance aesthetic brilliance with cognitive efficiency.",
      skills: ["Behavioral Psychology", "Design Token Systems", "Motion Choreography", "Accessibility (WCAG)", "High-Fidelity Prototyping"],
      tools: ["Figma Mastery", "Adobe Creative Suite", "Framer Motion", "Spline (3D Web)"]
    },
    {
      title: "Full-Stack Ecosystems",
      icon: Code2,
      description: "Developing resilient backends and blazing-fast frontends. My code is built for high load, zero downtime, and absolute clarity.",
      skills: ["Next.js 15 & React 19", "TypeScript Architecture", "Node.js Performance", "PostgreSQL & Redis", "Cloud Infrastructure"],
      tools: ["Vercel / AWS", "Docker / K8s", "GraphQL / REST", "Zod Validation"]
    },
    {
      title: "Odoo ERP Architecture",
      icon: Layers,
      description: "Certified expertise in business optimization. I don't just implement Odoo; I orchestrate business workflows that save thousands of hours.",
      skills: ["Financial Workflows", "Supply Chain Automation", "Custom Module Dev", "API Integration", "Business Intelligence"],
      tools: ["Python / OWL", "PostgreSQL", "Odoo Enterprise", "JSON-RPC"]
    }
  ];

  return (
    <main className="pt-32 pb-24 px-6 bg-background min-h-screen">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-32"
        >
          <h1 className="text-xs uppercase tracking-[0.5em] text-primary font-bold mb-6">Capabilities</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">The Tech <br /><span className="text-gradient">Spectrum.</span></h2>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            A comprehensive suite of technical proficiencies designed to handle the most demanding digital challenges of the modern enterprise. I don't just write code; I engineer solutions.
          </p>
        </motion.div>

        {/* Detailed Breakdown */}
        <div className="space-y-48">
          {categories.map((cat, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-10 sticky top-32"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(0,186,242,0.15)]">
                  <cat.icon size={40} />
                </div>
                <h3 className="text-5xl font-bold tracking-tighter">{cat.title}</h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-light">{cat.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cat.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-4 text-sm text-white/70 font-bold group">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform" /> {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="cyber-glass rounded-[3rem] p-12 md:p-16 border-white/5 hover:border-primary/20 transition-all shadow-2xl"
              >
                <h4 className="text-xs uppercase tracking-[0.4em] text-muted-foreground font-bold mb-10">Strategic Stack</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {cat.tools.map(tool => (
                    <div key={tool} className="flex flex-col gap-3 p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all">
                      <span className="text-xl font-bold tracking-tight">{tool}</span>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Industry Standard Compliance</span>
                    </div>
                  ))}
                </div>

                <div className="mt-16 p-10 rounded-[2.5rem] bg-secondary/5 border border-secondary/10 flex items-start gap-6">
                  <Shield className="w-8 h-8 text-secondary shrink-0" />
                  <div className="space-y-2">
                    <h5 className="text-sm uppercase tracking-widest font-bold text-secondary">Operational Integrity</h5>
                    <p className="text-sm text-muted-foreground italic leading-relaxed font-light">
                      All architectural patterns are validated against modern security standards and optimized for sub-100ms response times.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Global Reach Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-48 py-32 border-t border-white/5 text-center space-y-16"
        >
          <div className="space-y-6 max-w-3xl mx-auto">
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Global Deployment Ready.</h3>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              Experience with multi-territory business logic, including VAT compliance across the EU, GCC, and North American tax structures within Odoo environments.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, label: "Multi-Language", value: "RTL Support" },
              { icon: Database, label: "Data Integrity", value: "ACID Compliant" },
              { icon: Smartphone, label: "Responsive", value: "Device Agnostic" },
              { icon: Zap, label: "Speed", value: "Edge Optimized" }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <item.icon className="w-10 h-10 text-primary mx-auto opacity-50" />
                <h5 className="text-xs uppercase tracking-widest font-bold text-white/60">{item.label}</h5>
                <p className="text-lg font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default ExpertisePage;
