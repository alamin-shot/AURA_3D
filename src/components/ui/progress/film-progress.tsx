"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

interface FilmProgressProps {
  visible: boolean;
}

const FilmProgress = forwardRef<HTMLDivElement, FilmProgressProps>(
  function FilmProgress({ visible }, ref) {
    return (
      <motion.div
        className="absolute bottom-[6%] inset-x-6 h-1 bg-white/20 z-10 rounded-full pointer-events-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div
          ref={ref}
          className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
          style={{ width: "0%" }}
        />
      </motion.div>
    );
  }
);

export default FilmProgress;
