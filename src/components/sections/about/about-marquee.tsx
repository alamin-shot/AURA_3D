import MarqueeRow from "@/components/ui/marquee/marquee-row";
import FadeEdge from "@/components/ui/marquee/fade-edge";
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
} from "@/config/about_config/about-marquee";

export default function AboutMarquee() {
  return (
    <div
      className="relative border-y border-[var(--border)] overflow-hidden py-4 mt-16"
      aria-label="Technology keywords"
    >
      <FadeEdge side="left" />
      <FadeEdge side="right" />

      <MarqueeRow items={[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE]} speed={32} />
      <MarqueeRow
        items={[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO]}
        speed={38}
        reverse
        delay={-5}
        ghost
      />
    </div>
  );
}
