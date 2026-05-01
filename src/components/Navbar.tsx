
"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navItems = [
    { name: '01 Expertise', href: '#expertise' },
    { name: '02 Artifacts', href: '#artifacts' },
    { name: '03 Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl"
    >
      <div className="liquid-glass rounded-full px-6 py-4 flex items-center justify-between">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-lg font-bold tracking-tighter text-gradient cursor-pointer"
        >
          TALHA.DURRANI
        </motion.div>
        
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1, color: "var(--primary)" }}
              className="text-xs font-medium tracking-widest text-muted-foreground uppercase hover:text-white transition-all"
            >
              {item.name}
            </motion.a>
          ))}
        </div>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="md:hidden text-white"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="4" width="20" height="2" fill="currentColor" />
            <rect y="9" width="20" height="2" fill="currentColor" />
            <rect y="14" width="20" height="2" fill="currentColor" />
          </svg>
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
