"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Flame, Leaf, Sofa, UsersRound, UtensilsCrossed } from "lucide-react";
import { Eyebrow, RevealLines } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REASONS = [
  { icon: Flame, t: "Authentic Flavours", d: "South Indian recipes made the traditional way: fermented batters, fresh chutneys, slow-simmered sambar." },
  { icon: Leaf, t: "Fresh Ingredients", d: "Vegetables, herbs and coconut prepped every day, and juices squeezed to order." },
  { icon: UtensilsCrossed, t: "Multiple Cuisines", d: "Dosa, noodles, pizza and paneer, all at one table. No more arguing over where to eat." },
  { icon: Sofa, t: "Great Ambience", d: "Courtyard umbrellas, bamboo huts and warm lights. Pretty enough for the 'gram." },
  { icon: UsersRound, t: "Perfect Hangout Spot", d: "Next to the Medical College on Sailana Road. Easy for students, families and friends to reach." },
];

export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: cards rise from different depths and land together (scrubbed),
      // the icon tile settles from a slight zoom.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-why]").forEach((card, i) => {
          gsap.fromTo(card, { y: 120 + 70 * i }, {
            y: 0, ease: "none",
            scrollTrigger: { trigger: "[data-why-list]", start: "top bottom", end: `top ${30 - i * 2}%`, scrub: 0.6 },
          });
          gsap.fromTo(card.querySelector("[data-why-icon]"), { scale: 0.6, rotate: -20 }, {
            scale: 1, rotate: 0, ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 60%", scrub: 0.6 },
          });
        });
      });
      // Mobile (one column): each card rises and grows as it enters, scrubbed.
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-why]").forEach((card) => {
          gsap.fromTo(card, { y: 70, scale: 0.92 }, {
            y: 0, scale: 1, ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 65%", scrub: 0.5 },
          });
          gsap.fromTo(card.querySelector("[data-why-icon]"), { scale: 0.6, rotate: -20 }, {
            scale: 1, rotate: 0, ease: "none",
            scrollTrigger: { trigger: card, start: "top 95%", end: "top 60%", scrub: 0.5 },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="why-title" className="relative bg-white px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Eyebrow>Why The South Cafe</Eyebrow>
            <RevealLines
              lines={[<>Five reasons</>, <>to <span className="italic font-normal text-gold-deep">come back.</span></>]}
              className="mt-5 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.02em] text-espresso"
            />
          </div>

          <ol data-why-list className="grid gap-4 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, t, d }, i) => (
              <li key={t} data-why className={`will-change-transform ${i === 4 ? "sm:col-span-2" : ""}`}>
              <div
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
                className={`group h-full relative overflow-hidden rounded-[28px] border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_60px_-35px_rgba(217,107,50,0.55)] md:p-8`}
              >
                <div className="flex items-start justify-between">
                  <span data-why-icon className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white">
                    <Icon size={26} aria-hidden />
                  </span>
                  <span className="font-display text-sm font-bold text-espresso/25">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.01em] text-espresso md:text-3xl">{t}</h3>
                <p className="mt-2 max-w-md text-espresso/60">{d}</p>
              </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
