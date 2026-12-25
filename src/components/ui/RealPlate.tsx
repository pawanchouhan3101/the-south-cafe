"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useCanHover, useReducedMotion } from "@/lib/hooks";

/**
 * A real photographed masala dosa plate (cut out from a top-down photo).
 * It turns slowly like a plate on a lazy Susan, tilts toward the pointer,
 * and has soft rising steam. Everything is transform/opacity, so it stays smooth.
 */
export function RealPlate({ className = "", priority = false, badge = true }: { className?: string; priority?: boolean; badge?: boolean }) {
  const tilt = useRef<HTMLDivElement>(null);
  const canHover = useCanHover();
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = tilt.current;
    if (!el || !canHover || reduce) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      rx(((e.clientY / window.innerHeight) - 0.5) * -14);
      ry(((e.clientX / window.innerWidth) - 0.5) * 14);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [canHover, reduce]);

  return (
    <div className={`relative aspect-square [perspective:1400px] ${className}`}>
      <div ref={tilt} className="relative h-full w-full transform-3d will-change-transform">
        {/* contact shadow (static, cheap) */}
        <div aria-hidden className="absolute inset-[6%] translate-x-[3%] translate-y-[6%] rounded-full bg-[radial-gradient(circle,rgba(90,58,34,0.45)_0%,rgba(90,58,34,0.18)_55%,transparent_72%)]" />

        {/* the plate */}
        <div className="absolute inset-[4%] animate-[plate-spin_90s_linear_infinite] will-change-transform motion-reduce:animate-none">
          <Image
            src="/food/dosa-plate.webp"
            alt="Masala dosa on a banana leaf with sambar and coconut chutney"
            fill
            priority={priority}
            sizes="(min-width: 768px) 46vw, 88vw"
            quality={85}
            className="select-none object-contain"
            draggable={false}
          />
        </div>

        {/* rising steam */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="steam absolute bottom-[45%] h-[38%] w-[16%] rounded-full"
              style={{ left: `${36 + i * 11}%`, animationDelay: `${i * 1.6}s` }}
            />
          ))}
        </div>

        {/* rotating badge */}
        {badge && (
          <svg viewBox="0 0 200 200" aria-hidden className="absolute -right-[2%] -top-[2%] w-[26%] animate-[plate-spin_24s_linear_infinite] motion-reduce:animate-none">
            <defs>
              <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="96" fill="#fff" />
            <circle cx="100" cy="100" r="96" fill="none" stroke="#ebe4da" />
            <text fontSize="15.5" letterSpacing="3.6" fill="#17110e" fontWeight="700" fontFamily="var(--font-manrope)">
              <textPath href="#badge-circle">AUTHENTIC • SOUTH INDIAN • RATLAM •</textPath>
            </text>
            <circle cx="100" cy="100" r="30" fill="#d96b32" />
            <path d="M100 82c.5 9 7.6 16.5 16.6 17-9 .5-16.1 8-16.6 17-.5-9-7.6-16.5-16.6-17 9-.5 16.1-8 16.6-17z" fill="#fff" />
          </svg>
        )}
      </div>
    </div>
  );
}
