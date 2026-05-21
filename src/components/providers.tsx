"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import { CursorProvider } from "@/context/cursor-context";
import CustomCursor from "@/components/cursor/custom-cursor";
import NoiseTexture from "@/components/ui/noise-texture";
import type { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * CLIENT — single provider boundary wrapping the entire app.
 * layout.tsx (SERVER) imports this once. All hooks, context, and
 * browser-dependent providers live here and nowhere above.
 */
export default function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <CursorProvider>
        {/* Cursor renders at root so it overlays everything */}
        <CustomCursor />

        {/* Film grain — decorative, always present */}
        <NoiseTexture opacity={0.028} />

        {children}

        {/* Toast portal — needs access to DOM */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--surface)",
              color: "var(--text-primary)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#00f5d4", secondary: "#080810" },
            },
            error: { iconTheme: { primary: "#ff006e", secondary: "#ffffff" } },
            loading: {
              iconTheme: { primary: "#7928ca", secondary: "#080810" },
            },
          }}
        />
      </CursorProvider>
    </ThemeProvider>
  );
}
