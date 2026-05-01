"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const navItems = [
    { name: 'Expertise', href: '/expertise' },
    { name: 'Artifacts', href: '/artifacts' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl"
    >
      <div className="cyber-glass rounded-full px-8 py-4 flex items-center justify-between border-white/5">
        <Link href="/" className="text-xl font-bold tracking-tighter text-gradient hover:scale-105 transition-transform">
          TALHA.DURRANI
        </Link>
        
        <div className="hidden md:flex gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:text-primary ${
                pathname === item.href ? 'text-primary' : 'text-muted-foreground/60'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="md:hidden text-white"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;