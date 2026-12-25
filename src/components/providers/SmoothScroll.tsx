"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Phones hide/show the address bar while scrolling, which resizes the viewport.
// Don't recalculate every trigger for that: it causes visible jumps mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

type ScrollTo = (target: string | number, opts?: { offset?: number }) => void;
const ScrollCtx = createContext<ScrollTo>(() => {});
export const useScrollTo = () => useContext(ScrollCtx);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth wheel scrolling (desktop). Touch devices keep native momentum scrolling.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate scroll positions once images/fonts have settled, so pinned
  // sections and reveals trigger at the right place.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("intro:done", refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 2500);
    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("intro:done", refresh);
      window.clearTimeout(t);
    };
  }, []);

  // CSS reveal system: mark the page as JS-ready, then reveal [data-reveal] on view.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const observeAll = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    observeAll();
    // menu filtering adds new cards: watch for them
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Touch screens: the hover state of a card (.group) plays when it reaches the
  // middle band of the screen, and resets when it leaves (see globals.css).
  useEffect(() => {
    const touch = window.matchMedia("(hover: none)");
    if (!touch.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.setAttribute("data-inview", "");
          else e.target.removeAttribute("data-inview");
        });
      },
      { rootMargin: "-38% 0px -38% 0px" },
    );
    const seen = new WeakSet<Element>();
    const observeAll = () =>
      document.querySelectorAll("main .group, footer .group").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  const scrollTo = useCallback<ScrollTo>((target, opts) => {
    const offset = opts?.offset ?? 0;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.4 });
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = document.querySelector(target);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
    }
  }, []);

  return <ScrollCtx.Provider value={scrollTo}>{children}</ScrollCtx.Provider>;
}

/** Anchor that scrolls smoothly through Lenis but still works without JS. */
export function ScrollLink({
  href,
  children,
  onNavigate,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; onNavigate?: () => void }) {
  const scrollTo = useScrollTo();
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!href.startsWith("#")) return;
        e.preventDefault();
        onNavigate?.();
        scrollTo(href);
        history.replaceState(null, "", href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
