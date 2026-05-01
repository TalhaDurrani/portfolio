
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, Target } from 'lucide-react';

const Proposition = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row gap-24 items-center">
        <div className="w-full lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight"
          >
            The Single Point of <br />
            <span className="text-gradient">Critical Convergence.</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              Why work with Talha? Because you are ready to stop settling for average. 
              Skip the communication gap between designers, developers, and consultants.
            </p>
            
            <p className="text-lg text-white font-medium leading-relaxed italic border-l-2 border-primary pl-6">
              "You get the hybrid architect who owns the entire stack, from pixel-perfect UI to the ERP core."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
              {[
                { icon: ShieldCheck, title: "Zero Communication Lag", desc: "One expert for the entire lifecycle." },
                { icon: Cpu, title: "High-Load Ready", desc: "Engineered for massive scalability." },
                { icon: Zap, title: "Fast-Track Deployment", desc: "Rapid iterations, production focused." },
                { icon: Target, title: "Business Alignment", desc: "Certified Odoo logic in every line." },
              ].map((item, i) => (
                <div key={item.title} className="flex flex-col gap-3">
                  <div className="text-secondary flex items-center gap-2 font-bold tracking-widest uppercase text-[10px]">
                    <item.icon className="w-4 h-4" /> {item.title}
                  </div>
                  <p className="text-muted-foreground text-sm font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 h-[600px] relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full liquid-glass rounded-[3rem] p-12 flex flex-col justify-center items-center text-center overflow-hidden border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-30" />
            
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-48 h-48 bg-white/[0.02] rounded-full border border-white/10 flex items-center justify-center backdrop-blur-3xl shadow-2xl mb-12"
            >
              <div className="w-32 h-32 bg-primary/20 blur-[40px] rounded-full animate-pulse" />
              <Cpu size={80} className="text-primary absolute z-20 opacity-80" />
            </motion.div>

            <div className="relative z-10 space-y-4">
              <h4 className="text-2xl font-bold tracking-tighter">Liquid Logic System</h4>
              <p className="text-muted-foreground font-light max-w-sm">
                Proprietary architectural patterns that ensure visual elegance never compromises system integrity.
              </p>
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                ))}
              </div>
            </div>

            {/* Simulated Data Points */}
            <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-secondary rounded-full animate-ping" />
            <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping" style={{ animationDelay: '1s' }} />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Proposition;
