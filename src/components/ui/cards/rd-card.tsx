"use client";

import { motion } from "framer-motion";
import Counter from "@/components/animations/counter";

export default function RDCard() {
  return (
    <motion.div
      className="relative overflow-hidden p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] flex items-center gap-6 group cursor-default"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
    >
      <div className="flex-1">
        <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
          Years of R&amp;D
        </p>
        <Counter
          from={0}
          to={3}
          duration={1.8}
          suffix=" years"
          className="text-2xl font-display font-bold text-[var(--text-primary)]"
        />
      </div>
      <div
        className="w-px self-stretch bg-[var(--border)]"
        aria-hidden="true"
      />
      <div className="flex-1 text-right">
        <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
          Hand-built in
        </p>
        <p className="text-base font-display font-semibold text-[var(--text-primary)]">
          Osaka, Japan
        </p>
      </div>
      <div className="flex items-center gap-2 pl-2 border-l border-[var(--border)]">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
        </span>
        <span className="text-[9px] font-mono text-brand-primary tracking-widest uppercase">
          Live
        </span>
      </div>
    </motion.div>
  );
}
