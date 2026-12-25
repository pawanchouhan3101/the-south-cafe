"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CAPTION = "Made fresh, made hot.";

/**
 * Cinematic opener: a small rounded frame sits between two words. As you scroll,
 * the words slide apart, the frame opens to full screen (clip-path), the photo
 * settles from a zoom, letterbox bars slide in and the caption rises letter by letter.
 * Everything is scrubbed to the scrollbar, transforms and clip-path only.
 */
export function KitchenReel() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          const startClip = desktop ? "inset(24% 33% 24% 33% round 36px)" : "inset(30% 12% 30% 12% round 28px)";
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
          });
          tl.fromTo("[data-frame]", { clipPath: startClip }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
            .fromTo("[data-media]", { scale: desktop ? 1.4 : 1.12 }, { scale: 1, duration: 1.2 }, 0)
            .to("[data-word-l]", { xPercent: -120, opacity: 0, duration: 0.7 }, 0)
            .to("[data-word-r]", { xPercent: 120, opacity: 0, duration: 0.7 }, 0)
            .fromTo("[data-shade]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.7)
            .fromTo("[data-bar]", { scaleY: 0 }, { scaleY: 1, duration: 0.35 }, 0.85)
            .fromTo("[data-cap] [data-c]", { yPercent: 110 }, { yPercent: 0, duration: 0.3, stagger: 0.02 }, 0.9)
            .fromTo("[data-meta]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, 1.1);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="reel-title" className="relative h-[260vh] bg-white motion-reduce:h-auto">
      <div className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:relative">
        {/* words either side of the small frame */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 flex items-center justify-between px-[3vw] font-display text-[clamp(2.6rem,9vw,9.5rem)] font-medium leading-none tracking-[-0.03em] text-espresso md:px-[4vw]">
          <span data-word-l className="max-md:absolute max-md:left-5 max-md:top-[17%]">Hot from</span>
          <span data-word-r className="italic font-normal text-orange max-md:absolute max-md:bottom-[17%] max-md:right-5">the kitchen</span>
        </div>

        <div data-frame className="absolute inset-0 z-10 overflow-hidden [clip-path:inset(30%_12%_30%_12%_round_28px)] md:[clip-path:inset(24%_33%_24%_33%_round_36px)] motion-reduce:[clip-path:none]">
          <div data-media className="absolute inset-0 will-change-transform">
            <Image src="/ambience/kitchen-chef.jpg" alt="Chef tossing a flaming pan over a high flame in the kitchen" fill sizes="100vw" quality={75} className="object-cover object-[30%_center] md:object-center" />
          </div>
          <div data-shade className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-espresso/10 opacity-0 motion-reduce:opacity-100" />

          {/* letterbox bars */}
          <i data-bar aria-hidden className="absolute inset-x-0 top-0 h-[7vh] origin-top scale-y-0 bg-espresso motion-reduce:scale-y-100" />
          <i data-bar aria-hidden className="absolute inset-x-0 bottom-0 h-[7vh] origin-bottom scale-y-0 bg-espresso motion-reduce:scale-y-100" />

          <div className="absolute inset-x-0 bottom-[12vh] mx-auto max-w-7xl px-5 text-white md:px-8">
            <h2 id="reel-title" data-cap aria-label={CAPTION} className="font-display text-[clamp(2.8rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.02em]">
              {CAPTION.split(" ").map((w, wi) => (
                <span key={wi} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                  {[...w].map((c, ci) => (
                    <span key={ci} data-c className={`inline-block ${wi >= 2 ? "italic font-normal text-gold" : ""}`}>{c}</span>
                  ))}
                </span>
              ))}
            </h2>
            <div data-meta className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-white/80">
              <p className="max-w-md">High flame for the wok, a screaming-hot tawa for the dosa. Come hungry, leave happy.</p>
              <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso/70">
                Representative photo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
