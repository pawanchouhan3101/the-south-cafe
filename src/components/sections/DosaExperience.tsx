"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useScrollTo } from "@/components/providers/SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHAPTERS = [
  {
    n: "01", t: "The Roll", tag: "Masala Dosa",
    d: "Paper-thin, rolled long and served hot. The way a masala dosa should arrive at your table.",
    img: "/food/dosa.jpg", alt: "Rolled masala dosa with small bowls of chutney and sambar",
  },
  {
    n: "02", t: "The Crisp", tag: "Fresh off the tawa",
    d: "Golden, lacy edges from a screaming-hot tawa. You hear the crunch before you taste it.",
    img: "/food/dosa-leaf.jpg", alt: "Crisp golden dosa on a banana leaf, seen from above",
  },
  {
    n: "03", t: "The Sides", tag: "Sambar & chutney",
    d: "Hot sambar and coconut chutney, simmered and ground fresh every morning. Dip generously.",
    img: "/food/idli-vada.jpg", alt: "Idli and vada with sambar and chutneys",
  },
  {
    n: "04", t: "The Spread", tag: "South Indian thali",
    d: "Served on the leaf, the traditional way. Bring friends, order more, share everything.",
    img: "/food/banana-leaf-meal.jpg", alt: "South Indian meal served on a banana leaf",
  },
];

/**
 * Pinned scroll story with four real photographs.
 * Scroll position picks the chapter; the photo, text and progress change with
 * CSS transitions (transform / opacity / clip-path), so it stays smooth and
 * never shows a half-finished frame. The active photo gets a gentle scrubbed drift.
 */
export function DosaExperience() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          const next = Math.min(CHAPTERS.length - 1, Math.floor(s.progress * CHAPTERS.length));
          if (next !== activeRef.current) {
            activeRef.current = next;
            setActive(next);
          }
          root.current?.style.setProperty("--p", s.progress.toFixed(4));
        },
      });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // slow cinematic drift across the whole section
      gsap.fromTo("[data-drift]", { yPercent: -4 }, {
        yPercent: 4, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
    },
    { scope: root },
  );

  /** Jump to a chapter (thumbnails / progress steps). */
  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    scrollTo(top + run * ((i + 0.5) / CHAPTERS.length));
  };

  const c = CHAPTERS[active];

  return (
    <section id="experience" ref={root} aria-labelledby="exp-title" className="relative h-[400vh] bg-sand">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-4 px-5 pb-5 pt-20 md:grid-cols-[0.9fr_1.1fr] md:grid-rows-1 md:items-center md:gap-14 md:px-8 md:py-24">
          {/* ---------- story ---------- */}
          <div className="order-2 flex flex-col md:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange">The anatomy of a dosa</p>
            <h2 id="exp-title" className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.02em] text-espresso">
              Golden. <span className="italic text-gold-deep">Crisp.</span> Ours.
            </h2>

            {/* chapter text: all stacked, only the active one is visible */}
            <div className="relative mt-4 min-h-[7.5rem] md:mt-12 md:min-h-[12rem]" aria-live="polite">
              {CHAPTERS.map((ch, i) => (
                <div
                  key={ch.n}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out-expo ${
                    i === active ? "translate-y-0 opacity-100 delay-150" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl font-normal italic text-orange md:text-7xl">{ch.n}</span>
                    <h3 className="font-display text-3xl font-medium text-espresso md:text-5xl">{ch.t}</h3>
                  </div>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-espresso/65 md:mt-5 md:text-lg">{ch.d}</p>
                </div>
              ))}
            </div>

            {/* progress: 4 segments, the active one fills with scroll */}
            <div className="mt-4 md:mt-8">
              <div className="flex gap-2" role="tablist" aria-label="Dosa story chapters">
                {CHAPTERS.map((ch, i) => (
                  <button
                    key={ch.n}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`${ch.n} ${ch.t}`}
                    onClick={() => goTo(i)}
                    className="group flex-1 py-2"
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-espresso/10">
                      <span
                        className="block h-full origin-left rounded-full bg-orange"
                        style={{
                          transform: `scaleX(${i < active ? 1 : i > active ? 0 : `calc((var(--p, 0) * ${CHAPTERS.length}) - ${i})`})`,
                        }}
                      />
                    </span>
                    <span className={`mt-2 hidden text-left text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors md:block ${i === active ? "text-espresso" : "text-espresso/35 group-hover:text-espresso/60"}`}>
                      {ch.t}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* thumbnails (desktop) */}
            <div className="mt-8 hidden gap-3 md:flex">
              {CHAPTERS.map((ch, i) => (
                <button
                  key={ch.n}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${ch.t}`}
                  className={`relative h-16 w-20 overflow-hidden rounded-xl transition-all duration-500 ${
                    i === active ? "opacity-100 ring-2 ring-orange ring-offset-2 ring-offset-sand" : "opacity-50 hover:opacity-90"
                  }`}
                >
                  <Image src={ch.img} alt="" fill sizes="80px" quality={60} className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ---------- photo frame ---------- */}
          <div className="relative order-1 h-full min-h-0 md:order-2 md:h-[76vh]">
            <div className="relative h-full overflow-hidden rounded-[28px] bg-line shadow-[0_50px_100px_-50px_rgba(23,17,14,0.55)] md:rounded-[36px]">
              {CHAPTERS.map((ch, i) => (
                <div
                  key={ch.n}
                  className="absolute inset-0 transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(0.77,0,0.18,1)]"
                  style={{ zIndex: i, clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                  aria-hidden={i !== active}
                >
                  <div
                    className="absolute inset-0 transition-transform duration-[1600ms] ease-out-expo"
                    style={{ transform: i === active ? "scale(1)" : i < active ? "scale(1.04)" : "scale(1.18)" }}
                  >
                    <div data-drift className="absolute inset-[-5%] will-change-transform">
                      <Image
                        src={ch.img}
                        alt={ch.alt}
                        fill
                        sizes="(min-width: 768px) 55vw, 100vw"
                        quality={85}
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* overlays */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
              <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso/70">
                Representative photo
              </span>
              <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between text-white md:bottom-7 md:left-7 md:right-7">
                <div key={c.n} className="animate-[chip-in_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">{c.n} / 04</p>
                  <p className="font-display text-2xl font-medium md:text-3xl">{c.tag}</p>
                </div>
                <p className="font-display text-sm italic text-white/80">The South Cafe</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
