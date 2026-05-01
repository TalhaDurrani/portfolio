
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
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="cyber-glass rounded-full px-4 md:px-8 py-3 flex items-center gap-8 md:gap-12 border-white/5 pointer-events-auto"
      >
        <Link href="/" className="text-lg md:text-xl font-bold tracking-tighter text-gradient hover:scale-105 transition-transform shrink-0">
          TALHA.DURRANI
        </Link>
        
        <div className="flex items-center gap-6 md:gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:text-primary relative group ${
                pathname === item.href ? 'text-primary' : 'text-muted-foreground/60'
              }`}
            >
              {item.name}
              {pathname === item.href && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3 border-l border-white/10 pl-8 ml-2">
          <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">Network: Active</span>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
