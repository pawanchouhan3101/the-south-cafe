"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SHOWCASE } from "@/lib/menu";
import { Eyebrow } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Five chapters. Desktop: the section pins and scrolls sideways; each image
 * grows into place and drifts for parallax (transforms only, so it stays at 60fps).
 * Mobile: stacked chapters with simple reveals.
 */
export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const tr = track.current!;
        const distance = () => tr.scrollWidth - window.innerWidth;
        const scrollTween = gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 0.6,
            end: () => "+=" + distance(),
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo("[data-progress]", { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + distance(), scrub: 0.6, invalidateOnRefresh: true },
        });

        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((p) => {
          gsap.from(p.querySelector("[data-frame]"), {
            scale: 0.82, ease: "none",
            scrollTrigger: { trigger: p, containerAnimation: scrollTween, start: "left 100%", end: "left 30%", scrub: true },
          });
          gsap.fromTo(p.querySelector("[data-img]"), { xPercent: -8 }, {
            xPercent: 8, ease: "none",
            scrollTrigger: { trigger: p, containerAnimation: scrollTween, start: "left right", end: "right left", scrub: true },
          });
          gsap.from(p.querySelectorAll("[data-char]"), {
            yPercent: 110, stagger: 0.025, ease: "expo.out", duration: 0.9,
            scrollTrigger: { trigger: p, containerAnimation: scrollTween, start: "left 85%", toggleActions: "play none none reverse" },
          });
        });
      });

      // Mobile: stacked chapters. Each photo opens out of a smaller rounded frame,
      // drifts inside it, and the title letters rise, all scrubbed to the scroll.
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((p) => {
          const frame = p.querySelector("[data-frame]");
          gsap.fromTo(frame, { clipPath: "inset(12% 14% 12% 14% round 28px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none",
            scrollTrigger: { trigger: frame, start: "top 95%", end: "top 35%", scrub: 0.5 },
          });
          gsap.fromTo(p.querySelector("[data-img]"), { yPercent: -7, scale: 1.12 }, {
            yPercent: 7, scale: 1, ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.5 },
          });
          gsap.from(p.querySelectorAll("[data-char]"), {
            yPercent: 110, stagger: 0.03, ease: "expo.out", duration: 0.9,
            scrollTrigger: { trigger: p, start: "top 82%", toggleActions: "play none none reverse" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="showcase" ref={root} aria-labelledby="showcase-title" className="relative overflow-hidden bg-sand md:h-[100svh]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 pt-24 md:px-8 md:pt-28">
        <Eyebrow>Signature Kitchens</Eyebrow>
        <h2 id="showcase-title" className="sr-only">Our signature cuisines</h2>
        <div className="hidden h-px w-48 bg-espresso/10 md:block">
          <div data-progress className="h-full origin-left bg-orange" />
        </div>
      </div>

      <div ref={track} className="flex flex-col gap-20 px-5 pb-24 pt-40 will-change-transform md:h-full md:w-max md:flex-row md:items-center md:gap-0 md:px-0 md:pb-0 md:pt-20">
        {/* intro panel */}
        <div data-reveal className="flex shrink-0 flex-col justify-center md:h-full md:w-[46vw] md:pl-[8vw]">
          <p className="font-display text-[clamp(2.8rem,6vw,6.5rem)] font-medium leading-[0.88] tracking-[-0.02em] text-espresso">
            Five <span className="italic font-normal text-gold-deep">kitchens.</span>
            <br />One <span className="text-orange">table.</span>
          </p>
          <p className="mt-6 max-w-sm text-espresso/65">
            Scroll through the flavours that live under our roof, from the dosa griddle to the mocktail bar.
          </p>
        </div>

        {SHOWCASE.map((c, idx) => (
          <article
            key={c.id}
            data-panel
            className="group relative flex shrink-0 flex-col gap-7 md:h-full md:w-[86vw] md:flex-row md:items-center md:gap-[4vw] md:px-[4vw] lg:w-[78vw]"
          >
            <div data-reveal className="relative z-10 md:w-[40%]">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-orange">
                <span className="font-display text-base">{c.index}</span> {c.kicker}
              </p>
              <h3 className="font-display text-[clamp(2.8rem,5.4vw,6.2rem)] font-medium leading-[0.86] tracking-[-0.02em] text-espresso">
                {c.title.split(" ").map((word, wi) => (
                  <span key={wi} className="block overflow-hidden whitespace-nowrap">
                    {word.split("").map((ch, i) => (
                      <span key={i} data-char className="inline-block">{ch}</span>
                    ))}
                  </span>
                ))}
              </h3>
              <p className="mt-5 font-serif text-2xl italic text-gold-deep md:text-3xl">{c.dishes}</p>
              <p className="mt-4 max-w-sm leading-relaxed text-espresso/65">{c.description}</p>
            </div>

            <div data-reveal="zoom" className="relative w-full md:w-[56%]">
            <div
              data-frame
              data-cursor="Taste"
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-line shadow-[0_40px_80px_-40px_rgba(23,17,14,0.45)] md:aspect-auto md:h-[66vh]"
            >
              <div data-img className="absolute inset-[-8%]">
                <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]">
                <Image
                  src={c.image}
                  alt={`${c.title}: ${c.dishes}`}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  quality={75}
                  loading={idx < 2 ? "eager" : "lazy"}
                  className="object-cover"
                />
                </div>
              </div>
              <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso/70">
                Representative photo
              </span>
              <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white font-display text-sm font-medium text-orange shadow-md">
                {c.index}
              </span>
            </div>
            </div>
          </article>
        ))}
        <div className="hidden w-[10vw] shrink-0 md:block" aria-hidden />
      </div>
    </section>
  );
}
