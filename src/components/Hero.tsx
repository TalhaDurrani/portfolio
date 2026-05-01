"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Zap, Activity, Cpu, Shield, Globe } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden perspective-1000"
    >
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      
      {/* 3D Floating Elements */}
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="container mx-auto px-6 text-center z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-3 cyber-glass px-6 py-2 rounded-full text-[10px] tracking-[0.4em] uppercase mb-12 text-primary border-primary/20"
        >
          <Activity className="w-3 h-3 animate-pulse" />
          Neural Core Operational
        </motion.div>

        <div className="relative inline-block">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-bold font-headline tracking-tighter leading-none mb-10"
          >
            Talha Durrani.<br />
            <span className="text-gradient">Architecting Reality.</span>
          </motion.h1>
          
          {/* Animated Glow Shard */}
          <motion.div 
            animate={{ 
              top: ["10%", "50%", "10%"],
              left: ["10%", "90%", "10%"],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -z-10 w-64 h-64 bg-primary/20 blur-[120px] rounded-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-16 font-light tracking-wide leading-relaxed"
        >
          Precision-engineered <span className="text-white font-medium">Next.js Ecosystems</span>, 
          immersive <span className="text-white font-medium">UI Architecture</span>, and 
          certified <span className="text-white font-medium">Odoo ERP Orchestration</span>. 
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link href="/contact" className="h-14 px-10 flex items-center justify-center bg-primary text-white rounded-full font-bold tracking-[0.2em] uppercase text-[11px] shadow-[0_0_40px_rgba(0,186,242,0.4)] hover:scale-105 transition-all">
            Initiate Project
          </Link>
          
          <Link href="/expertise" className="h-14 px-10 flex items-center justify-center cyber-glass border border-white/10 text-white rounded-full font-bold tracking-[0.2em] uppercase text-[11px] hover:bg-white/5 transition-all group">
            Analyze Stack
            <Cpu className="ml-3 w-4 h-4 group-hover:rotate-12 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Extreme Visual Elements: Transcendental Bloom */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Central Core Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-gradient-to-tr from-primary/10 via-secondary/5 to-transparent blur-[160px] opacity-40 rounded-full animate-blob" />
        
        {/* Kinetic Light Lines */}
        <motion.div 
          animate={{ y: [0, 40, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary to-transparent" 
        />
        <motion.div 
          animate={{ y: [0, -60, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-secondary to-transparent" 
        />
      </div>

      {/* Floating Meta Stats */}
      <div className="absolute bottom-12 left-12 hidden lg:flex flex-col gap-6">
        {[
          { icon: Shield, label: "Integrity", value: "Verified" },
          { icon: Globe, label: "Latency", value: "8ms Avg" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + i * 0.2 }}
            className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/40"
          >
            <stat.icon size={14} />
            <span>{stat.label}: {stat.value}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Hero;