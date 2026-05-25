"use client";

import CustomCursor from "@/components/cursor/custom-cursor";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import NoiseTexture from "@/components/ui/noise-texture";
import AudioToggle from "../ui/audio-toggle";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>

      <CustomCursor />
      <NoiseTexture opacity={0.028} />
      <Navigation />
      <main id="main-content">
        {children}
      </main>
      <Footer />
      <AudioToggle />
    </>
  );
}
