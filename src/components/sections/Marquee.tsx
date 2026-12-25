"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["Masala Dosa", "Idli", "Uttapam", "Hakka Noodles", "Manchurian", "Pizza", "Pasta", "Paneer Butter Masala", "Dal Makhani", "Shakes", "Mocktails", "Filter Coffee"];

/** Endless dish ticker that leans with your scroll speed. */
export function Marquee({ tone = "orange" }: { tone?: "orange" | "cream" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const skew = gsap.quickTo(el, "skewX", { duration: 0.8, ease: "power3" });
    const st = ScrollTrigger.create({
      onUpdate: (s) => skew(gsap.utils.clamp(-6, 6, s.getVelocity() / -400)),
    });
    return () => st.kill();
  }, []);

  const bg = tone === "orange" ? "bg-orange text-white" : "bg-sand text-espresso";
  const items = [...WORDS, ...WORDS];
  return (
    <div className="relative z-10 -my-10 overflow-x-clip py-4" aria-hidden>
    <div className={`-rotate-2 overflow-hidden py-5 ${bg}`}>
      <div ref={ref}>
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {items.map((w, i) => (
            <span key={i} className="flex items-center gap-8 font-display text-3xl font-medium tracking-[-0.01em] md:text-5xl">
              {i % 3 === 1 ? <span className="italic font-normal">{w}</span> : w}
              <Star />
            </span>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

function Star() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" className="shrink-0" aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
    </svg>
  );
}
