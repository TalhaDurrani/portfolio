"use client";

import React from 'react';
import ContactForm from '@/components/ContactForm';
import { motion } from 'framer-motion';

const ContactPage = () => {
  return (
    <main className="pt-32 pb-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-24 text-center mx-auto"
        >
          <h1 className="text-xs uppercase tracking-[0.5em] text-primary font-bold mb-6">Engagement</h1>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">Initialize <br /><span className="text-gradient">Contact.</span></h2>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            Ready to collaborate? Let's discuss your project parameters and engineer a solution that scales.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </main>
  );
};

export default ContactPage;