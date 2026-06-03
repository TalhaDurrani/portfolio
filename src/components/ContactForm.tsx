
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle2, Terminal } from 'lucide-react';

const ContactForm = () => {
  const [status, setStatus] = useState<'idle' | 'transmitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('transmitting');
    
    // Simulate Matrix-style transmission
    setTimeout(() => {
      setStatus('success');
    }, 2500);
  };

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4">Final Transmission</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">Initiate <br />Deployment.</h3>
          <p className="text-xl text-muted-foreground font-light leading-relaxed mb-12">
            Ready to elevate your digital presence? Transmit your query and let's forge something extraordinary.
          </p>
          
          {/* <div className="space-y-8">
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                <Terminal size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Encrypted Channel</p>
                <p className="text-white font-medium">direct@talha.durrani</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                <Terminal size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Operational Status</p>
                <p className="text-white font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Available for Q4 2024
                </p>
              </div>
            </div>
          </div> */}
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="liquid-glass rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[500px] border-secondary/20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-8"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h4 className="text-3xl font-bold tracking-tighter mb-4">Transmission Received.</h4>
                <p className="text-muted-foreground font-light text-lg">
                  Query transmitted. Preparing bandwidth for response. Expect a ping within 24 standard hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStatus('idle')}
                  className="mt-12 text-xs font-bold tracking-widest uppercase text-secondary hover:text-white transition-all"
                >
                  Return to Control
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="liquid-glass rounded-3xl p-8 md:p-12 space-y-6 relative overflow-hidden"
              >
                {status === 'transmitting' && (
                  <div className="absolute inset-0 z-50 bg-[#0B020B]/90 backdrop-blur-md flex flex-col items-center justify-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
                    <div className="text-xs font-mono tracking-widest text-primary text-center">
                      <p className="animate-pulse">DECRYPTING PACKETS...</p>
                      <p className="mt-2 text-white/40">UPLOADING TO DIGITAL CORE</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 ml-2">Initiator Identity</label>
                    <input 
                      required
                      placeholder="Name / Organization"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all placeholder:text-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 ml-2">Project Classification</label>
                    <select className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all appearance-none cursor-pointer">
                      <option>Full-Stack Development</option>
                      <option>UI/UX Overhaul</option>
                      <option>Odoo ERP Implementation</option>
                      <option>Technical Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 ml-2">Budget Allocation</label>
                  <input 
                    placeholder="Approximate Budget (USD)"
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all placeholder:text-white/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 ml-2">Transmission Data</label>
                  <textarea 
                    required
                    placeholder="Describe your vision..."
                    rows={4}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all placeholder:text-white/20 resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "var(--primary)" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-primary/80 text-white rounded-xl font-bold tracking-[0.2em] uppercase text-xs flex items-center justify-center gap-3 shadow-lg shadow-primary/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Transmit Query
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
