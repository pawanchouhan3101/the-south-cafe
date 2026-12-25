"use client";

import { Flame, Leaf, Sofa, UsersRound, UtensilsCrossed } from "lucide-react";
import { Eyebrow, RevealLines } from "@/components/ui/Reveal";

const REASONS = [
  { icon: Flame, t: "Authentic Flavours", d: "South Indian recipes made the traditional way: fermented batters, fresh chutneys, slow-simmered sambar." },
  { icon: Leaf, t: "Fresh Ingredients", d: "Vegetables, herbs and coconut prepped every day, and juices squeezed to order." },
  { icon: UtensilsCrossed, t: "Multiple Cuisines", d: "Dosa, noodles, pizza and paneer, all at one table. No more arguing over where to eat." },
  { icon: Sofa, t: "Great Ambience", d: "Courtyard umbrellas, bamboo huts and warm lights. Pretty enough for the 'gram." },
  { icon: UsersRound, t: "Perfect Hangout Spot", d: "Next to the Medical College on Sailana Road. Easy for students, families and friends to reach." },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="relative bg-white px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div className="md:sticky md:top-32 md:self-start">
            <Eyebrow>Why The South Cafe</Eyebrow>
            <RevealLines
              lines={[<>Five reasons</>, <>to <span className="italic font-normal text-gold-deep">come back.</span></>]}
              className="mt-5 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.02em] text-espresso"
            />
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, t, d }, i) => (
              <li
                key={t}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
                className={`group relative overflow-hidden rounded-[28px] border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_60px_-35px_rgba(217,107,50,0.55)] md:p-8 ${
                  i === 4 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white">
                    <Icon size={26} aria-hidden />
                  </span>
                  <span className="font-display text-sm font-bold text-espresso/25">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.01em] text-espresso md:text-3xl">{t}</h3>
                <p className="mt-2 max-w-md text-espresso/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
