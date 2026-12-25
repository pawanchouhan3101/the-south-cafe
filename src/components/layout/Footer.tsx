"use client";

import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { ScrollLink, useScrollTo } from "@/components/providers/SmoothScroll";
import { FadeUp } from "@/components/ui/Reveal";

export function Footer() {
  const scrollTo = useScrollTo();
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

        <FadeUp>
          <p aria-hidden className="mt-14 select-none text-center font-display text-[15vw] font-medium leading-[0.8] tracking-[-0.02em] md:mt-20">
            South<span className="text-orange">.</span>Cafe
          </p>
        </FadeUp>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-espresso/55 md:flex-row">
          <p>© 2026 {SITE.name}, Ratlam. Open since {SITE.openedOn}.</p>
          <p>South Indian cafe &amp; restaurant in Ratlam · Dosa · Chinese · Main Course · Shakes &amp; Mocktails</p>
        </div>
      </div>
    </footer>
  );
}
