"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Tag = "p" | "h2" | "h3";

/**
 * A paragraph that "reads itself" as you scroll: every letter starts faint and
 * lights up in order, with a small swell as it arrives. Tied to the scrollbar
 * (scrub), so it pauses when you stop and rewinds when you scroll back.
 *
 * Wrap words in *asterisks* to accent them. Screen readers and search engines
 * get the plain sentence; without JS or with reduced motion, the text is simply shown.
 */
export function ScrubText({
  children,
  as: As = "p",
  className = "",
  start = "top 88%",
  end = "bottom 55%",
}: {
  children: string;
  as?: Tag;
  className?: string;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const chars = gsap.utils.toArray<HTMLElement>("[data-c]", ref.current);
      gsap.set(chars, { opacity: 0.14 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start, end, scrub: 0.5 },
      });
      // each letter: fade in and swell (0.94 → 1.12 → 1), offset one after another
      tl.to(chars, { opacity: 1, duration: 0.4, stagger: 0.06, ease: "none" }, 0)
        .fromTo(chars, { scale: 0.94 }, { scale: 1.12, duration: 0.25, stagger: 0.06, ease: "power1.out" }, 0)
        .to(chars, { scale: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0.25);
    },
    { scope: ref },
  );

  const words = children
    .split("*")
    .flatMap((part, i) => part.trim().split(/\s+/).filter(Boolean).map((w) => ({ w, em: i % 2 === 1 })));

  return (
    <As ref={ref as never} className={className}>
      <span className="sr-only">{children.replaceAll("*", "")}</span>
      <span aria-hidden>
        {words.map(({ w, em }, wi) => (
          <Fragment key={wi}>
            <span className={`inline-block whitespace-nowrap ${em ? "font-serif italic text-orange" : ""}`}>
              {[...w].map((c, ci) => (
                <span key={ci} data-c className="inline-block origin-bottom">
                  {c}
                </span>
              ))}
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </As>
  );
}
