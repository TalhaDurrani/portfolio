
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code2, Layers, Shield, Globe, Database, Zap, Smartphone, Search, CheckCircle2 } from 'lucide-react';

const ExpertisePage = () => {
  const categories = [
    {
      title: "UI/UX Engineering",
      icon: Layout,
      description: "Building interfaces that breathe. I architect high-fidelity design systems that balance aesthetic dominance with cognitive efficiency.",
      skills: ["Behavioral Design", "Motion Choreography", "Design Tokens", "Accessibility"],
      tools: ["Figma Architecture", "Framer Motion", "Spline", "GSAP"]
    },
    {
      title: "Full-Stack Ecosystems",
      icon: Code2,
      description: "Developing resilient digital infrastructure. My code is built for high-concurrency, zero downtime, and absolute clarity.",
      skills: ["Next.js 15 (RSC)", "TypeScript Architecture", "Node.js Performance", "PostgreSQL"],
      tools: ["Vercel Edge", "AWS / Docker", "GraphQL / REST", "Zod Validation"]
    },
    {
      title: "Odoo ERP Orchestration",
      icon: Layers,
      description: "Certified expertise in business logic optimization. I transform complex workflows into streamlined, automated digital engines.",
      skills: ["Financial Engineering", "Supply Chain Automation", "Custom Module Dev", "API Logic"],
      tools: ["Python / OWL", "Odoo Enterprise", "PostgreSQL", "JSON-RPC"]
    }
  ];

  return (
    <main className="pt-48 pb-24 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-32"
        >
          <h1 className="text-[10px] uppercase tracking-[0.6em] text-primary font-bold mb-8">Capabilities Matrix</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.8] mb-12 leading-none">The Tech <br /><span className="text-gradient">Ecosystem.</span></h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
            A specialized suite of technical proficiencies engineered for the modern enterprise. I solve complexity through precision architecture.
          </p>
        </motion.div>

        {/* Detailed Vertical Breakdown */}
        <div className="space-y-48">
          {categories.map((cat, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-10 lg:sticky lg:top-48"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary shadow-lg border border-primary/20">
                  <cat.icon size={32} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">{cat.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed font-light">{cat.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-3 text-xs text-white/70 font-bold group">
                      <CheckCircle2 size={14} className="text-primary" /> {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="cyber-glass rounded-[3rem] p-10 md:p-14 border-white/10 shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[60px] -z-10" />
                <h4 className="text-[9px] uppercase tracking-[0.5em] text-white/30 font-black mb-12">Proprietary Stack</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {cat.tools.map(tool => (
                    <div key={tool} className="space-y-3 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                      <span className="text-base font-bold tracking-tight group-hover:text-primary transition-colors">{tool}</span>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1.5, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                      <span className="text-[8px] uppercase tracking-widest text-white/20 font-bold">Optimized</span>
                    </div>
                  ))}
                </div>

                <div className="mt-14 p-8 rounded-[2rem] bg-secondary/5 border border-secondary/10 flex items-start gap-6">
                  <Shield className="w-8 h-8 text-secondary shrink-0" />
                  <div className="space-y-2">
                    <h5 className="text-[9px] uppercase tracking-[0.3em] font-black text-secondary">Security Protocol</h5>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light italic">
                      Validated against modern security standards and optimized for global scale.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Strategic Footprint */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-48 py-32 border-t border-white/5 text-center space-y-20"
        >
          <div className="space-y-6 max-w-2xl mx-auto">
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">Global <br />Deployment.</h3>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Experience in multi-territory expansion, handling complex VAT structures and multi-language support across global markets.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: Globe, label: "Network", value: "Global CDN" },
              { icon: Database, label: "Integrity", value: "ACID Compliant" },
              { icon: Smartphone, label: "Response", value: "Sub-100ms" },
              { icon: Zap, label: "Availability", value: "99.99%" }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <item.icon className="w-10 h-10 text-primary mx-auto opacity-50 hover:opacity-100 transition-opacity" />
                <div className="space-y-1">
                  <h5 className="text-[9px] uppercase tracking-widest font-black text-white/30">{item.label}</h5>
                  <p className="text-lg font-bold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default ExpertisePage;
