
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, ArrowRight, Zap, Database, Layers } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-portrait');

  return (
    <div className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-background">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-3 cyber-glass px-6 py-2 rounded-full text-[10px] tracking-[0.4em] uppercase text-primary border-primary/20">
              <Activity className="w-3 h-3 animate-pulse" />
              Strategic Architect 0.1
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-white">
                Engineering <br />
                <span className="text-gradient">Digital Dominance.</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-xl">
                I build high-performance <span className="text-white font-medium underline decoration-primary/30 underline-offset-4">Next.js Ecosystems</span> and 
                certified <span className="text-white font-medium underline decoration-secondary/30 underline-offset-4">Odoo ERP Orchestrations</span> that bridge the gap between 
                complex logic and human intuition.
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              <Link href="/contact" className="h-14 px-10 flex items-center justify-center bg-primary text-white rounded-full font-bold tracking-[0.2em] uppercase text-[11px] shadow-[0_0_40px_rgba(0,186,242,0.3)] hover:scale-105 hover:shadow-primary/50 transition-all">
                Initiate Deployment
              </Link>
              <Link href="/expertise" className="h-14 px-10 flex items-center justify-center cyber-glass border border-white/10 text-white rounded-full font-bold tracking-[0.2em] uppercase text-[11px] hover:bg-white/5 transition-all group">
                Analyze Stack <Cpu className="ml-3 w-4 h-4 group-hover:rotate-12 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/5">
              {[
                { label: "Architecture", value: "Cloud-First" },
                { label: "Integrity", value: "Enterprise" },
                { label: "Performance", value: "Lighthouse 100" }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">{stat.label}</p>
                  <p className="text-sm font-bold text-white/80">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Visual Artifact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative perspective-1000 hidden lg:block"
          >
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden cyber-glass border-white/10 group">
              <Image 
                src={heroImage?.imageUrl || "https://picsum.photos/seed/talha/800/1000"} 
                alt="Talha Durrani"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                priority
                data-ai-hint="professional architect"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 -left-8 cyber-glass p-4 rounded-2xl border-primary/20 backdrop-blur-3xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-white/40">Latency</p>
                    <p className="text-lg font-bold">12ms</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-24 -right-12 cyber-glass p-6 rounded-3xl border-secondary/20 backdrop-blur-3xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Layers className="text-secondary w-5 h-5" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">ERP Core</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-1 w-6 bg-secondary/30 rounded-full" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-[120px] rounded-full opacity-30 animate-pulse" />
          </motion.div>

        </div>
      </div>

      {/* Extreme Visual Elements: Transcendental Bloom */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary/5 blur-[160px] opacity-20 rounded-full" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-secondary/5 blur-[160px] opacity-20 rounded-full" />
      </div>
    </div>
  );
};

export default Hero;
