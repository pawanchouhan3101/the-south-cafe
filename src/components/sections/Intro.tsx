import { Eyebrow } from "@/components/ui/Reveal";
import { ScrubText } from "@/components/ui/ScrubText";

export function Intro() {
  return (
    <section aria-label="About The South Cafe" className="relative bg-white px-5 pb-24 pt-32 md:px-8 md:pb-40 md:pt-48">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>More than a cafe</Eyebrow>
        <ScrubText className="mt-8 font-display text-[clamp(1.9rem,4.4vw,4.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-espresso">
          {"Batter fermented *overnight,* chutneys ground every morning, and a tawa that stays hot all day. From crispy *masala dosa* to Hakka noodles, pizza and thick shakes, The South Cafe brings real South Indian flavour to *Ratlam.*"}
        </ScrubText>
      </div>
    </section>
  );
}
