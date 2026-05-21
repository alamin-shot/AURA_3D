import AnimatedSection from "@/components/animations/animated-section";
import StatCard from "@/components/ui/cards/about-stat-card";
import RDCard from "@/components/ui/cards/rd-card";
import { STATS_DATA, STAT_META } from "@/config/about_config/about-stats";

export default function AboutStats() {
  return (
    <div className="grid grid-cols-2 gap-4 content-start">
      {STATS_DATA.map((stat, i) => (
        <AnimatedSection key={stat.label} animation="scaleUp" delay={i * 0.1}>
          <StatCard stat={stat} meta={STAT_META[i]} index={i} />
        </AnimatedSection>
      ))}
      <AnimatedSection
        animation="slideLeft"
        delay={0.42}
        className="col-span-2"
      >
        <RDCard />
      </AnimatedSection>
    </div>
  );
}
