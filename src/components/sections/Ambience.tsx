"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { AMBIENCE } from "@/lib/ambience";
import { SITE } from "@/lib/site";
import { Eyebrow, FadeUp, RevealLines } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SPANS = [
  "col-span-2 md:col-span-7 md:row-span-2",
  "col-span-1 md:col-span-5",
  "col-span-1 md:col-span-5",
  "col-span-2 md:col-span-4",
  "col-span-1 md:col-span-4",
  "col-span-1 md:col-span-4",
  "col-span-2 md:col-span-12",
];

export function Ambience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // gentle parallax inside each frame (transform only)
      gsap.utils.toArray<HTMLElement>("[data-amb-inner]").forEach((inner) => {
        gsap.fromTo(inner, { yPercent: -5 }, {
          yPercent: 5, ease: "none",
          scrollTrigger: { trigger: inner.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="ambience" ref={root} aria-labelledby="amb-title" className="relative bg-sand px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Eyebrow>The Space</Eyebrow>
            <RevealLines
              lines={[<>Stay for the</>, <><span className="italic font-normal text-gold-deep">vibe.</span></>]}
              className="mt-5 font-display text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.86] tracking-[-0.02em] text-espresso"
            />
          </div>
          <FadeUp className="space-y-4 text-espresso/65">
            <p>
              An open courtyard with colourful umbrellas, red wicker chairs and thatched bamboo huts. Inside, woven pendant lights
              and a hanging egg chair. Bring the family, bring the whole gang.
            </p>
            <p className="text-sm text-espresso/50">
              Photos here are representative of the mood. For real pictures of our space, see{" "}
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-orange underline underline-offset-4">
                our Instagram
              </a>
              , or better, come and see it in person.
            </p>
          </FadeUp>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-5">
          {AMBIENCE.map((a, i) => (
            <li key={a.title} className={SPANS[i]} data-reveal="zoom" style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <figure className="group relative h-full overflow-hidden rounded-[28px] bg-line" data-cursor="Visit">
                <div
                  className={`relative w-full ${
                    i === 0 ? "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[40rem]" : i === 6 ? "aspect-[16/9] md:aspect-[21/7]" : "aspect-[4/5]"
                  }`}
                >
                  <div data-amb-inner className="absolute inset-[-6%]">
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]">
                      <Image
                        src={a.photo}
                        alt={a.alt}
                        fill
                        quality={75}
                        sizes={i === 0 || i === 6 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 35vw, 50vw"}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
                  {a.representative && (
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso/70">
                      Representative
                    </span>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white md:p-6">
                    <p className="font-display text-lg font-medium leading-tight md:text-2xl">{a.title}</p>
                    <p className="mt-1 hidden text-sm text-white/80 sm:block">{a.caption}</p>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>

        <FadeUp className="mt-10 flex justify-center">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange"
          >
            See real photos on Instagram
            <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
