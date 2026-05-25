import type { FeatureItem } from "@/config/features_config/features";
import { JSX } from "react";

export function FeatureSVG({ feature: f, index }: { feature: FeatureItem; index: number }) {
    const visual = VISUALS[index] ?? VISUALS[0];
    return (
        <div className="relative">
            <div className="absolute inset-0 blur-3xl rounded-full scale-75" style={{ background: f.accent }} aria-hidden="true" />
            <div className="relative">{visual(f.color)}</div>
        </div>
    );
}

const VISUALS: Array<(color: string) => JSX.Element> = [
    // 01 – Neural ANC: concentric radar rings
    (color) => (
        <svg viewBox="0 0 260 260" className="w-64 h-64 opacity-80" aria-hidden="true">
            {[30, 60, 90, 115, 130].map((r, i) => (
                <circle key={r} cx="130" cy="130" r={r} fill="none" stroke={color}
                    strokeWidth={i === 4 ? 0.5 : 1} opacity={0.15 + i * 0.15}
                    strokeDasharray={i % 2 === 0 ? "4 6" : "none"} />
            ))}
            <circle cx="130" cy="130" r="14" fill={color} opacity={0.9} />
            <circle cx="130" cy="130" r="6" fill="var(--bg)" />
        </svg>
    ),

    // 02 – Spatial Audio: sound arcs
    (color) => (
        <svg viewBox="0 0 260 260" className="w-64 h-64 opacity-80" aria-hidden="true">
            {[40, 75, 110, 145].map((r, i) => (
                <path key={r} d={`M ${130 - r * 0.86} ${130 - r * 0.5} A ${r} ${r} 0 0 1 ${130 + r * 0.86} ${130 - r * 0.5}`}
                    fill="none" stroke={color} strokeWidth={1.5 - i * 0.2} opacity={0.7 - i * 0.12} />
            ))}
            <rect x="122" y="130" width="16" height="40" rx="8" fill={color} opacity={0.8} />
        </svg>
    ),

    // 03 – Quantum Drivers: waveform
    (color) => (
        <svg viewBox="0 0 260 120" className="w-72 h-36 opacity-80" aria-hidden="true">
            <path d="M0,60 C20,30 40,90 60,60 C80,30 100,90 120,60 C140,30 160,90 180,60 C200,30 220,90 240,60 C250,45 255,52 260,60"
                fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M0,60 C20,50 40,70 60,60 C80,50 100,70 120,60 C140,50 160,70 180,60 C200,50 220,70 240,60 C250,55 255,57 260,60"
                fill="none" stroke={color} strokeWidth="1" opacity={0.3} strokeLinecap="round" />
        </svg>
    ),

    // 04 – Biometric Sync: heartbeat line
    (color) => (
        <svg viewBox="0 0 260 120" className="w-72 h-36 opacity-80" aria-hidden="true">
            <path d="M0,60 L40,60 L55,30 L65,90 L80,20 L95,100 L110,60 L150,60 L165,45 L175,75 L185,60 L260,60"
                fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="80" cy="20" r="4" fill={color} />
        </svg>
    ),
];