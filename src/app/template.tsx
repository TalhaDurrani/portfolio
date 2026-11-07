"use client";
import { motion } from "motion/react";
import { useEffects } from "@/components/Effects";
export default function Template({ children }: { children: React.ReactNode }) {
  const { reduced } = useEffects();
  return (
    <motion.div
      initial={{ y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      {children}
    </motion.div>
  );
}
