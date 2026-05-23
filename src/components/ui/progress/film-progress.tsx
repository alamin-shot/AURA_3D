"use client";

import { motion } from "framer-motion";

interface FilmProgressProps {
  progress: number;
  visible: boolean;
}

export default function FilmProgress({ progress, visible }: FilmProgressProps) {
  return (
    <motion.div
      className="absolute bottom-[6%] inset-x-6 h-1 bg-white/20 z-10 rounded-full pointer-events-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
        style={{ width: `${progress * 100}%` }}
        transition={{ duration: 0.05 }}
      />
    </motion.div>
  );
}
