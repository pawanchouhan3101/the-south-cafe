"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useCanHover, useReducedMotion } from "@/lib/hooks";

/** Small dot + lagging ring. The ring grows over links and shows a label over [data-cursor]. */
export function Cursor() {
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!canHover || reduce || !dot.current || !ring.current) return;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    };
    let last: Element | null = null;
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      if (t === last) return;
      last = t;
      const text = t?.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, {
        scale: t ? (text ? 2.4 : 1.6) : 1,
        backgroundColor: text ? "rgba(217,107,50,0.95)" : "rgba(217,107,50,0)",
        borderColor: text ? "rgba(217,107,50,0)" : "rgba(23,17,14,0.35)",
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.2, overwrite: "auto" });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [canHover, reduce]);

  if (!canHover || reduce) return null;
  return (
    <div aria-hidden className="cursor-ui pointer-events-none fixed inset-0 z-[70]">
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-orange opacity-0 will-change-transform" />
      <div
        ref={ring}
        className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-espresso/35 opacity-0 will-change-transform"
      >
        <span ref={label} className="text-[5px] font-bold uppercase tracking-widest text-white" />
      </div>
    </div>
  );
}
