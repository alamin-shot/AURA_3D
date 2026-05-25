"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/config/brand";

export default function Preloader() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(false), 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[var(--bg)]"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    {/* Animated rings */}
                    <div className="relative w-20 h-20 mb-8">
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                className="absolute inset-0 rounded-full border border-brand-primary"
                                initial={{ scale: 0, opacity: 1 }}
                                animate={{ scale: [0, 1.5, 2], opacity: [1, 0.5, 0] }}
                                transition={{
                                    duration: 1.8,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                    ease: "easeOut",
                                }}
                                aria-hidden="true"
                            />
                        ))}
                        <span className="absolute inset-2 rounded-full bg-brand-primary/20" />
                    </div>

                    {/* Wordmark */}
                    <motion.p
                        className="font-display text-4xl font-bold tracking-[0.3em] text-[var(--text-primary)]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        {BRAND.name}
                        <span className="text-brand-primary">.</span>
                    </motion.p>

                    {/* Tagline */}
                    <motion.p
                        className="mt-3 text-xs uppercase tracking-[0.35em] text-brand-primary/60 font-mono"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                    >
                        {BRAND.tagline}
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}