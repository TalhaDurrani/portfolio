
"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Code2, 
  Palette, 
  Zap, 
  Layers, 
  ArrowUpRight, 
  Cpu, 
  Globe, 
  Monitor,
  Send,
  Loader2,
  CheckCircle2,
  Package,
  LineChart,
  Figma,
  Smartphone
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Expertise from '@/components/Expertise';
import Artifacts from '@/components/Artifacts';
import Proposition from '@/components/Proposition';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative min-h-screen overflow-x-hidden selection:bg-primary/30">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 blur-[120px] rounded-full animate-blob-reverse" />
      </div>

      <Navbar />

      <section id="genesis">
        <Hero />
      </section>

      <section id="expertise" className="py-24 px-6 md:px-12 lg:px-24">
        <Expertise />
      </section>

      <section id="artifacts" className="py-24 px-6 md:px-12 lg:px-24 bg-white/[0.02]">
        <Artifacts />
      </section>

      <section id="proposition" className="py-24 px-6 md:px-12 lg:px-24">
        <Proposition />
      </section>

      <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-white/[0.02]">
        <ContactForm />
      </section>

      <footer className="py-12 px-6 md:px-24 text-center border-t border-white/5">
        <div className="flex flex-col items-center gap-6">
          <p className="text-4xl font-headline tracking-tighter text-white font-bold opacity-20">TALHA.DURRANI</p>
          <div className="flex gap-8 text-muted-foreground text-sm tracking-widest uppercase">
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
          <p className="text-muted-foreground/40 text-xs">
            © {new Date().getFullYear()} Talha Durrani. All Rights Reserved. Forged in Liquid Glass.
          </p>
        </div>
      </footer>
    </main>
  );
}
