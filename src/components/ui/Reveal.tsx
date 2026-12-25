"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Tag = "h1" | "h2" | "h3" | "p" | "div" | "span";

/**
 * Line-by-line masked heading reveal. Lines are passed explicitly so breaks are
 * deliberate on every screen. Uses gsap.from(), so if the animation never runs
 * the text simply stays visible.
 */
export function RevealLines({
  lines,
  as: As = "h2",
  className = "",
  delay = 0,
}: {
  lines: React.ReactNode[];
  as?: Tag;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".line-mask > span", {
        yPercent: 105,
        duration: 1.1,
        delay,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <As ref={ref as never} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span>{l}</span>
        </span>
      ))}
    </As>
  );
}

/** Fades and lifts into view (CSS transition, see globals.css). */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  zoom = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  zoom?: boolean;
}) {
  return (
    <div
      data-reveal={zoom ? "zoom" : ""}
      className={className}
      style={{ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-orange ${className}`}>
      <span className="h-px w-10 bg-current" aria-hidden />
      {children}
    </p>
  );
}
