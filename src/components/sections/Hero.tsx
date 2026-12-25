"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, MapPin, Star } from "lucide-react";
import { MagneticButton } from "@/components/ui/Magnetic";
import { RealPlate } from "@/components/ui/RealPlate";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { onIntroDone } from "@/components/layout/Preloader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // scroll: the plate turns and drifts down, the copy lifts away
      gsap.to("[data-plate]", {
        rotation: 50, yPercent: 18, scale: 0.88, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to("[data-hero-copy]", {
        y: -70, scale: 0.94, autoAlpha: 0, ease: "none", transformOrigin: "left top",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: 0.5 },
      });

      // entrance (from(): if it never runs, everything is still visible)
      const tl = gsap.timeline({ paused: true });
      tl.from("[data-hero-line] > span", { yPercent: 105, duration: 1.2, stagger: 0.09, ease: "expo.out" })
        .from("[data-hero-fade]", { y: 22, autoAlpha: 0, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.25)
        .from("[data-plate-in]", { scale: 0.6, rotation: -90, autoAlpha: 0, duration: 1.6, ease: "expo.out" }, 0)
        .from("[data-chip]", { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" }, 0.8);
      return onIntroDone(() => tl.play());
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute right-[-15%] top-[-10%] h-[56rem] w-[56rem] rounded-full bg-[radial-gradient(circle,#fdebd6_0%,rgba(255,243,222,0.5)_45%,transparent_70%)]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-6 px-5 pb-16 pt-28 md:grid-cols-[1.05fr_1fr] md:gap-4 md:px-8 md:pb-10 md:pt-24">
        <div data-hero-copy className="relative z-10">
          <p data-hero-fade className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
            </span>
            South Indian Cafe · Sailana Road, Ratlam
          </p>

          <h1 id="hero-title" className="font-display text-[clamp(3.2rem,7.2vw,7rem)] font-medium leading-[0.92] tracking-[-0.025em] text-espresso">
            <span className="sr-only">The South Cafe, Ratlam: South Indian food, dosa and more. </span>
            <span data-hero-line className="line-mask"><span>Cravings</span></span>
            <span data-hero-line className="line-mask whitespace-nowrap">
              <span><span className="italic text-gold-deep">meet</span> <span className="text-orange">Culture.</span></span>
            </span>
          </h1>

          <p data-hero-fade className="mt-7 max-w-md text-base leading-relaxed text-espresso/65 md:text-lg">
            From crispy masala dosa and soft idli to Chinese, pizza and thick shakes. The South Cafe brings authentic South Indian flavours to Sailana Road, Ratlam.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
            <MagneticButton href="#menu" icon={<ArrowUpRight size={18} aria-hidden />} onClick={(e) => { e.preventDefault(); scrollTo("#menu"); }}>
              Explore Menu
            </MagneticButton>
            <MagneticButton href="#visit" variant="ghost" icon={<MapPin size={16} aria-hidden />} onClick={(e) => { e.preventDefault(); scrollTo("#visit"); }}>
              Find Our Cafe
            </MagneticButton>
          </div>

          <dl data-hero-fade className="mt-12 hidden max-w-md grid-cols-3 gap-6 border-t border-line pt-6 md:grid">
            {[
              ["5", "Cuisines"],
              ["Fresh", "Chutneys daily"],
              ["Dec '26", "Opened"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-medium text-espresso">{v}</dd>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-espresso/50">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] md:max-w-none">
          <div data-plate className="will-change-transform">
            <div data-plate-in>
              <RealPlate priority />
            </div>
          </div>

          {/* floating detail chips */}
          <div data-chip className="absolute -left-2 bottom-[16%] flex items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(23,17,14,0.35)] md:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-orange">
              <Star size={18} fill="currentColor" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-lg font-medium leading-tight text-espresso">Masala Dosa</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso/50">House signature</span>
            </span>
          </div>
          <div data-chip className="absolute -right-1 bottom-[6%] hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(23,17,14,0.35)] sm:block md:right-2">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso/50">Served with</span>
            <span className="block font-display text-lg font-medium leading-tight text-espresso">Sambar &amp; Chutney</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#showcase")}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-espresso/45 transition-colors hover:text-orange md:flex"
      >
        Scroll
        <ArrowDown size={16} className="animate-bounce" aria-hidden />
      </button>
    </section>
  );
}
