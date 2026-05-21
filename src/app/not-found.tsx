import Link from "next/link";
import { BRAND } from "@/config/brand";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-void text-center px-6">
      <p className="font-mono text-brand-primary text-sm tracking-widest uppercase mb-4">
        Error 404
      </p>
      <h1 className="font-display text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
        Lost in space.
      </h1>
      <p className="text-[var(--text-secondary)] text-lg max-w-md mb-10 leading-relaxed">
        That frequency doesn`t exist in our spectrum. Let`s get you back to
        familiar ground.
      </p>
      <Link
        href="/"
        className="px-8 py-3 rounded-full bg-brand-primary text-brand-void font-semibold tracking-wide hover:bg-brand-primary/90 transition-colors"
      >
        Return to {BRAND.name}
      </Link>
    </div>
  );
}
