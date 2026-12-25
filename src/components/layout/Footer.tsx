"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { ScrollLink, useScrollTo } from "@/components/providers/SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORDMARK = ["S", "o", "u", "t", "h", ".", "C", "a", "f", "e"];

export function Footer() {
  const scrollTo = useScrollTo();
  const mark = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // giant wordmark: letters rise one after another as the footer scrolls in
      gsap.fromTo("[data-wm]", { yPercent: 100 }, {
        yPercent: 0, ease: "none", stagger: 0.08,
        scrollTrigger: { trigger: mark.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
      });
    },
    { scope: mark },
  );

  return (
    <footer className="relative overflow-hidden bg-white px-5 pb-8 text-espresso md:px-8">
      <div className="mx-auto max-w-7xl border-t border-line pt-10">
        <div className="grid gap-8 md:grid-cols-3">
          <p className="font-serif text-3xl italic">{SITE.tagline}</p>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-2 text-sm font-semibold">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <ScrollLink href={l.href} className="hover:text-orange">{l.label}</ScrollLink>
                </li>
              ))}
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-orange">Instagram</a>
              </li>
            </ul>
          </nav>
          <div className="flex items-start justify-between md:justify-end md:gap-6">
            <a href={SITE.phoneHref} className="text-sm font-semibold hover:text-orange">{SITE.phoneDisplay}</a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-white transition-[transform,background-color] duration-500 hover:-translate-y-1 hover:bg-orange"
            >
              <ArrowUp size={18} aria-hidden />
            </button>
          </div>
        </div>

        <p ref={mark} aria-hidden className="mt-14 flex select-none justify-center overflow-hidden pb-[0.06em] font-display text-[15vw] font-medium leading-[0.8] tracking-[-0.02em] md:mt-20">
          {WORDMARK.map((c, i) => (
            <span key={i} data-wm className={`inline-block will-change-transform ${c === "." ? "text-orange" : ""}`}>{c}</span>
          ))}
        </p>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-espresso/55 md:flex-row">
          <p>© 2026 {SITE.name}, Ratlam. Open since {SITE.openedOn}.</p>
          <p>South Indian cafe &amp; restaurant in Ratlam · Dosa · Chinese · Main Course · Shakes &amp; Mocktails</p>
        </div>
      </div>
    </footer>
  );
}
