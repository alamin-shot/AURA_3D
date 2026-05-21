"use client";

import CustomCursor from "@/components/cursor/custom-cursor";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import NoiseTexture from "@/components/ui/noise-texture";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Custom cursor — hidden on touch devices via CSS */}
      <CustomCursor />

      {/* Film grain noise */}
      <NoiseTexture opacity={0.028} />

      {/* Navigation */}
      <Navigation />

      {/* Page content */}
      <main id="main-content">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
