"use client";

import { motion } from "framer-motion";

interface FilmInfoProps {
  title: string;
  duration: string;
  visible: boolean;
}

export default function FilmInfo({ title, duration, visible }: FilmInfoProps) {
  return (
    <motion.div
      className="absolute bottom-[6%] inset-x-0 px-8 pb-6 z-10"
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/50 mb-1">
            AURA Official
          </p>
          <p className="text-sm font-display font-medium text-white">{title}</p>
        </div>
        <span className="text-xs font-mono text-white/50 pb-0.5">
          {duration}
        </span>
      </div>
    </motion.div>
  );
}
