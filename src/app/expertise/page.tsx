"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code2, Layers, Shield, Globe, Database, Zap, Smartphone, Search } from 'lucide-react';

const ExpertisePage = () => {
  const categories = [
    {
      title: "UI/UX Engineering",
      icon: Layout,
      description: "Building interfaces that breathe. I architect high-fidelity design systems that balance aesthetic dominance with cognitive efficiency.",
      skills: ["Behavioral Design", "Motion Choreography", "Design Tokens", "Accessibility (WCAG)", "3D Web Integration"],
      tools: ["Figma Architecture", "Framer Motion", "Spline", "GSAP"]
    },
    {
      title: "Full-Stack Ecosystems",
      icon: Code2,
      description: "Developing resilient digital infrastructure. My code is built for high-concurrency, zero downtime, and absolute clarity.",
      skills: ["Next.js 15 (RSC)", "TypeScript Architecture", "Node.js Performance", "PostgreSQL & Redis", "CI/CD Orchestration"],
      tools: ["Vercel Edge", "AWS / Docker", "GraphQL / REST", "Zod Validation"]
    },
    {
      title: "Odoo ERP Orchestration",
      icon: Layers,
      description: "Certified expertise in business logic optimization. I transform complex workflows into streamlined, automated digital engines.",
      skills: ["Financial Engineering", "Supply Chain Automation", "Custom Module Dev", "API Logic", "BI Dashboards"],
      tools: ["Python / OWL", "Odoo Enterprise", "PostgreSQL", "JSON-RPC"]
    }
  ];

  return (
    <main className="pt-48 pb-24 px-6 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-40"
        >
          <h1 className="text-[10px] uppercase tracking-[0.6em] text-primary font-bold mb-8">Capabilities Matrix</h1>
          <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8] mb-12">The Tech <br /><span className="text-gradient">Ecosystem.</span></h2>
          <p className="text-xl md:text-3xl text-muted-foreground font-light leading-relaxed">
            A specialized suite of technical proficiencies engineered for the modern enterprise. I solve complexity through precision architecture and visual refinement.
          </p>
        </motion.div>

        {/* Detailed Vertical Breakdown */}
        <div className="space-y-64">
          {categories.map((cat, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-12 lg:sticky lg:top-48"
              >
                <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(0,186,242,0.15)] border border-primary/20">
                  <cat.icon size={44} />
                </div>
                <div className="space-y-6">
                  <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">{cat.title}</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed font-light">{cat.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cat.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-4 text-xs md:text-sm text-white/70 font-bold group">
                      <div className="w-2 h-2 rounded-full bg-primary group-hover:shadow-[0_0_8px_rgba(0,186,242,1)] transition-all" /> {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="cyber-glass rounded-[4rem] p-10 md:p-20 border-white/10 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] -z-10" />
                <h4 className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-black mb-16">Proprietary Stack</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {cat.tools.map(tool => (
                    <div key={tool} className="space-y-4 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                      <span className="text-lg md:text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{tool}</span>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 2, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">Performance Optimized</span>
                    </div>
                  ))}
                </div>

                <div className="mt-20 p-10 rounded-[3rem] bg-secondary/5 border border-secondary/10 flex items-start gap-8">
                  <Shield className="w-10 h-10 text-secondary shrink-0" />
                  <div className="space-y-3">
                    <h5 className="text-xs uppercase tracking-[0.3em] font-black text-secondary">Security Protocol</h5>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light italic">
                      All architectural patterns are validated against modern security standards and optimized for massive global scale.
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
          className="mt-64 py-40 border-t border-white/5 text-center space-y-24"
        >
          <div className="space-y-8 max-w-3xl mx-auto">
            <h3 className="text-5xl md:text-8xl font-bold tracking-tighter">Global <br />Deployment.</h3>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              Vast experience in multi-territory digital expansion, handling complex VAT structures and multi-language support across EU and North American markets.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: Globe, label: "Network", value: "Global CDN" },
              { icon: Database, label: "Integrity", value: "ACID Logic" },
              { icon: Smartphone, label: "Edge", value: "Sub-100ms" },
              { icon: Zap, label: "Uptime", value: "99.99%" }
            ].map((item, i) => (
              <div key={i} className="space-y-6">
                <item.icon className="w-12 h-12 text-primary mx-auto opacity-50 hover:opacity-100 transition-opacity" />
                <div className="space-y-1">
                  <h5 className="text-[10px] uppercase tracking-widest font-black text-white/30">{item.label}</h5>
                  <p className="text-xl font-bold">{item.value}</p>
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