
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="inline-flex items-center gap-2 liquid-glass px-4 py-2 rounded-full text-xs tracking-widest uppercase mb-8 text-primary border-primary/20"
        >
          <Zap className="w-3 h-3 animate-pulse" />
          Quantum Architect V1.0
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold font-headline tracking-tighter leading-none mb-8"
        >
          Talha Durrani.<br />
          <span className="text-gradient">Architect of the Digital Future.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light tracking-wide leading-relaxed"
        >
          Engineering exquisite UI/UX, Full-Stack ecosystems, and certified Odoo ERP mastery. 
          I don't just build software; <span className="text-white font-medium">I forge digital realities.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(237, 108, 229, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-primary text-white rounded-full font-bold tracking-widest uppercase text-xs shadow-lg shadow-primary/20 transition-all"
          >
            Deploy a Project
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 liquid-glass border border-white/10 text-white rounded-full font-bold tracking-widest uppercase text-xs transition-all flex items-center gap-2 group"
          >
            Analyze my Stack
            <Activity className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Abstract Liquid Blob Visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10 opacity-30">
        <motion.div
          animate={{
            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 60% 30% 70% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary via-secondary to-primary blur-[100px]"
        />
      </div>
    </div>
  );
};

export default Hero;
