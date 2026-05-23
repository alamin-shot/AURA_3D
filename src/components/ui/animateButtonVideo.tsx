"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PlayButtonProps {
  visible: boolean;
  isHovered: boolean;
}

export default function PlayButton({ visible, isHovered }: PlayButtonProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="play"
          className="absolute inset-0 flex items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className={cn(
              "relative w-20 h-20 rounded-full flex items-center justify-center",
              "bg-white/10 border border-white/20 backdrop-blur-sm",
            )}
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span
              className="absolute inset-0 rounded-full border border-white/30 animate-pulse-ring"
              aria-hidden
            />
            <span className="text-white text-2xl ml-1" aria-hidden>
              ▶
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
