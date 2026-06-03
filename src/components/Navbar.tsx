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
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="cyber-glass rounded-full px-4 md:px-10 py-3 flex items-center justify-between md:justify-start gap-6 md:gap-12 border-white/10 pointer-events-auto max-w-fit mx-auto"
      >
        <Link href="/" className="text-base md:text-xl font-bold tracking-tighter text-gradient hover:scale-105 transition-transform shrink-0">
          Talha Durrani
        </Link>
        
        <div className="flex items-center gap-4 md:gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-[9px] md:text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:text-primary relative group ${
                pathname === item.href ? 'text-primary' : 'text-muted-foreground/60'
              }`}
            >
              {item.name}
              {pathname === item.href && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_10px_rgba(0,186,242,0.8)]"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3 border-l border-white/10 pl-8 ml-2">
          <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,242,186,0.8)] animate-pulse" />
          <span className="text-[9px] uppercase tracking-widest font-bold text-white/30 whitespace-nowrap">Core Active</span>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;