"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Short intro: wordmark + counter on white, then the panel slides away. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => {
      document.documentElement.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };
    if (reduce) {
      done();
      return;
    }
    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: done });
    tl.to(counter, {
      v: 100,
      duration: 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.v));
      },
    })
      .from(el.querySelectorAll("[data-word]"), { yPercent: 110, stagger: 0.06, duration: 0.7, ease: "expo.out" }, 0.1)
      .to(el.querySelector("[data-bar]"), { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0)
      .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.15");
    // safety: never block the page for more than 4s
    const failsafe = window.setTimeout(() => { tl.progress(1); }, 4000);
    return () => {
      tl.kill();
      window.clearTimeout(failsafe);
    };
  }, []);

  if (gone) return null;
  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading The South Cafe"
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-white will-change-transform"
    >
      <div className="font-display text-[13vw] font-medium leading-[0.9] tracking-[-0.01em] text-espresso md:text-[6vw]">
        {["The", "South", "Cafe"].map((w, i) => (
          <span key={w} className="mr-[0.18em] inline-block overflow-hidden align-bottom last:mr-0">
            <span data-word className={`inline-block ${i === 2 ? "text-orange" : ""}`}>{w}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 font-serif text-xl italic text-espresso/60 md:text-2xl">A Taste Beyond Ordinary.</p>
      <div className="absolute inset-x-6 bottom-8 flex items-center gap-4 md:inset-x-10">
        <div className="h-px flex-1 bg-line">
          <div data-bar className="h-full origin-left scale-x-0 bg-orange" />
        </div>
        <span ref={num} className="w-10 text-right font-display text-sm font-bold tabular-nums text-espresso/70">0</span>
      </div>
    </div>
  );
}

/** Runs when the intro has finished (immediately if it already has). */
export function onIntroDone(cb: () => void) {
  if (document.documentElement.dataset.intro === "done") {
    cb();
    return () => {};
  }
  window.addEventListener("intro:done", cb, { once: true });
  return () => window.removeEventListener("intro:done", cb);
}
