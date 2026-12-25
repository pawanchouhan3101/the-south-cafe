"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useCanHover } from "@/lib/hooks";

/** Wraps a single interactive child and pulls it toward the pointer. */
export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const canHover = useCanHover();

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [canHover, strength]);

  return <span ref={ref} className="inline-block">{children}</span>;
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "dark" | "ghost";
  icon?: React.ReactNode;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
};

const VARIANTS = {
  solid: "bg-orange text-white shadow-[0_12px_30px_-12px_rgba(217,107,50,0.7)] hover:bg-espresso",
  dark: "bg-espresso text-white hover:bg-orange",
  ghost: "border border-espresso/20 bg-white text-espresso hover:border-orange hover:text-orange",
};

/** Pill-shaped CTA with a magnetic pull and a rolling label. */
export function MagneticButton({ href, children, variant = "solid", icon, external, onClick, className = "" }: BtnProps) {
  return (
    <Magnetic>
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] transition-colors duration-500 ${VARIANTS[variant]} ${className}`}
      >
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{children}</span>
          <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
            {children}
          </span>
        </span>
        {icon && <span className="transition-transform duration-500 ease-out-expo group-hover:rotate-45">{icon}</span>}
      </a>
    </Magnetic>
  );
}
