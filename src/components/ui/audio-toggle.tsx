"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioToggle() {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const audio = new Audio("/audio/ambient.mp3");
        audio.loop = true;
        audio.volume = 0.3;
        audioRef.current = audio;

        // Try immediately
        const tryPlay = () => {
            audio.play().then(() => {
                setPlaying(true);
            }).catch(() => {
                // If blocked, retry every 500ms until it works or user closes page
                // Browsers allow autoplay after any interaction on the same domain
                const retry = setInterval(() => {
                    audio.play().then(() => {
                        setPlaying(true);
                        clearInterval(retry);
                    }).catch(() => { });
                }, 500);
            });
        };

        tryPlay();

        return () => {
            audio.pause();
            audio.src = "";
            audioRef.current = null;
        };
    }, []);

    const toggle = () => {
        if (!audioRef.current) return;
        if (playing) {
            audioRef.current.pause();
            setPlaying(false);
        } else {
            audioRef.current.play().then(() => setPlaying(true)).catch(() => { });
        }
    };

    return (
        <motion.button
            onClick={toggle}
            className="fixed bottom-6 right-6 z-[9999]"
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2.5, type: "spring", stiffness: 200, damping: 18 }}
            aria-label={playing ? "Pause ambient audio" : "Play ambient audio"}
        >
            <motion.span
                className="absolute inset-0 rounded-full"
                animate={{
                    boxShadow: playing
                        ? "0 0 24px rgba(0,245,212,0.4), 0 0 48px rgba(0,245,212,0.15)"
                        : "0 0 12px rgba(255,255,255,0.1), 0 0 24px rgba(255,255,255,0.05)",
                }}
                transition={{ duration: 1.5 }}
            />

            <span className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] backdrop-blur-xl shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-brand-primary/50">
                <span className="flex items-end gap-[2px] h-4">
                    {[0, 1, 2, 0, 1].map((_, i) => (
                        <motion.span
                            key={i}
                            className="w-[3px] rounded-full"
                            animate={
                                playing
                                    ? {
                                        height: [5, 16, 10, 14, 7][i],
                                        background: "#00f5d4",
                                        opacity: [0.6, 1, 0.8, 0.9, 0.7][i],
                                    }
                                    : { height: 5, background: "var(--text-muted)", opacity: 0.4 }
                            }
                            transition={{
                                duration: 0.55,
                                repeat: playing ? Infinity : 0,
                                repeatType: "reverse",
                                delay: i * 0.1,
                            }}
                        />
                    ))}
                </span>

                <motion.span
                    className="text-[11px] font-mono uppercase tracking-widest"
                    animate={{ color: playing ? "#00f5d4" : "var(--text-muted)" }}
                    transition={{ duration: 0.3 }}
                >
                    <AnimatePresence mode="wait">
                        {playing ? (
                            <motion.span key="on" initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 5 }}>
                                Sound On
                            </motion.span>
                        ) : (
                            <motion.span key="off" initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 5 }}>
                                Sound Off
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.span>
            </span>
        </motion.button>
    );
}