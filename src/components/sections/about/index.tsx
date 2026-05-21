import AboutStory from "./about-story";
import AboutStats from "./about-stats";
import AboutFeatures from "./about-features";
import AboutMarquee from "./about-marquee";
import { STATS } from "@/config/brand";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      aria-label="About AURA"
    >
      <div className="absolute inset-0 bg-grid opacity-10" aria-hidden="true" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(121,40,202,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="section-divider" aria-hidden="true" />

      <div className="container-aura relative z-10 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-16 xl:gap-28 mb-28">
          <AboutStory />
          <AboutStats />
        </div>
        <AboutFeatures />
      </div>

      <AboutMarquee />
    </section>
  );
}
