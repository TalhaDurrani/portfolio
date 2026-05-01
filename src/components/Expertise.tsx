
"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Palette, Code2, Layers, Figma, Database, TrendingUp } from 'lucide-react';

const Card = ({ title, description, icon: Icon, children, delay }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[500px] w-full liquid-glass rounded-3xl p-8 group overflow-hidden border-white/5"
    >
      <div style={{ transform: "translateZ(75px)" }} className="relative z-10 h-full flex flex-col">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
          <Icon className="text-primary w-6 h-6" />
        </div>
        <h3 className="text-3xl font-bold tracking-tighter mb-4">{title}</h3>
        <p className="text-muted-foreground font-light leading-relaxed mb-auto">
          {description}
        </p>
        
        <div className="mt-8">
          {children}
        </div>
      </div>

      {/* Card Decoration */}
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Icon size={120} />
      </div>
      
      {/* Light Sweep */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

const Expertise = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">Core Competencies</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Multidisciplinary Matrix</h3>
        </div>
        <p className="max-w-md text-muted-foreground font-light leading-relaxed text-sm md:text-base">
          A unique fusion of technical complexity and visual refinement, 
          bridging the gap between code, art, and enterprise logic.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card
          title="UI/UX Engineering"
          delay={0.1}
          description="Crafting interfaces that breathe. From deep behavioral psychology to pixel-perfect Figma prototypes that seamlessly translate into production-ready React components."
          icon={Palette}
        >
          <div className="flex items-center gap-4 text-xs tracking-widest uppercase text-muted-foreground/60">
            <Figma className="w-4 h-4" />
            <span>Design Systems</span>
            <div className="h-px flex-grow bg-white/10" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Animation', 'Typography', 'Psychology', 'Branding'].map(s => (
              <span key={s} className="px-3 py-1 bg-white/5 rounded-full border border-white/10">{s}</span>
            ))}
          </div>
        </Card>

        <Card
          title="Full-Stack Ecosystems"
          delay={0.2}
          description="Architecting resilient digital infrastructure. Next.js, Node.js, and complex PostgreSQL schemas designed for performance, security, and infinite scalability."
          icon={Code2}
        >
          <div className="flex items-center gap-4 text-xs tracking-widest uppercase text-muted-foreground/60">
            <Database className="w-4 h-4" />
            <span>Data Flow</span>
            <div className="h-px flex-grow bg-white/10" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['TypeScript', 'Next.js', 'Redis', 'WebSockets'].map(s => (
              <span key={s} className="px-3 py-1 bg-white/5 rounded-full border border-white/10">{s}</span>
            ))}
          </div>
        </Card>

        <Card
          title="Odoo ERP Architecture"
          delay={0.3}
          description="Business optimization redefined. Certified Odoo expertise to streamline supply chains, financial operations, and complex business workflows into a unified digital core."
          icon={Layers}
        >
          <div className="flex items-center gap-4 text-xs tracking-widest uppercase text-muted-foreground/60">
            <TrendingUp className="w-4 h-4" />
            <span>Optimization</span>
            <div className="h-px flex-grow bg-white/10" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Accounting', 'Logistics', 'CRM', 'Custom Dev'].map(s => (
              <span key={s} className="px-3 py-1 bg-white/5 rounded-full border border-white/10">{s}</span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Expertise;
