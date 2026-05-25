"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Counter from "@/components/animations/counter";
import { FeatureSVG } from "@/components/ui/svgs/feature-visuals";
import type { FeatureItem } from "@/config/features_config/features";

export default function FeaturePanel({
    feature: f,
    index,
}: {
    feature: FeatureItem;
    index: number;
}) {
    const metricNum = parseFloat(f.metric);
    const metricSuffix = f.metric.replace(/[\d.]+/, "");
    const hasDecimal = f.metric.includes(".");

    return (
        <div
            className="feature-panel group relative flex-shrink-0 w-screen h-full flex items-center"
            aria-label={`Feature ${f.number}: ${f.label}`}
        >
            {/* Side accent line – subtle hover expansion */}
            <div
                className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-500 group-hover:w-1.5"
                style={{
                    background: `linear-gradient(to bottom, transparent, ${f.color}, transparent)`,
                }}
                aria-hidden="true"
            />

            <div className="container-aura grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-center py-16">
                <div>
                    <div className="flex items-center gap-3 mb-6 reveal-item">
                        <span
                            className="font-mono text-5xl font-bold leading-none"
                            style={{ color: f.color, opacity: 0.15 }}
                        >
                            {f.number}
                        </span>
                        <span
                            className="px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase border"
                            style={{
                                color: f.color,
                                borderColor: `${f.color}40`,
                                background: f.accent,
                            }}
                        >
                            {f.label}
                        </span>
                    </div>

                    <h3
                        className="font-display font-bold leading-tight mb-6 reveal-item"
                        style={{
                            fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {f.title}
                    </h3>

                    <p className="text-[var(--text-secondary)] leading-loose text-base mb-8 max-w-md reveal-item">
                        {f.body}
                    </p>

                    <div className="flex items-end gap-2 reveal-item">
                        <Counter
                            from={0}
                            to={isNaN(metricNum) ? 0 : metricNum}
                            duration={1.8}
                            suffix={isNaN(metricNum) ? "" : metricSuffix}
                            decimals={hasDecimal ? 1 : 0}
                            className="font-display font-bold leading-none"
                            style={{
                                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                                color: f.color,
                            }}
                        />
                        <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest mb-2">
                            {f.metricLabel}
                        </span>
                    </div>
                </div>

                <motion.div
                    className="hidden lg:flex items-center justify-center reveal-item"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    whileHover={{ scale: 1.05 }}
                >
                    <FeatureSVG feature={f} index={index} />
                </motion.div>
            </div>

            <span
                className="absolute bottom-8 right-8 font-mono text-[10px] tracking-widest uppercase opacity-30"
                style={{ color: f.color }}
                aria-hidden="true"
            >
                {String(index + 1).padStart(2, "0")} / {String(4).padStart(2, "0")}
            </span>
        </div>
    );
}