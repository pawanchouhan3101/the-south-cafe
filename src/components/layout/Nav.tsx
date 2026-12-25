"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { ScrollLink } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setSolid(y > 40);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-colors duration-500 md:px-6 ${
            solid || open ? "border border-line bg-white/85 shadow-[0_10px_30px_-18px_rgba(23,17,14,0.35)] backdrop-blur-md" : "border border-transparent"
          }`}
        >
          <ScrollLink href="#top" className="font-display text-lg font-medium tracking-[-0.01em]" onNavigate={() => setOpen(false)}>
            The South<span className="text-orange">.</span>Cafe
          </ScrollLink>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <ScrollLink
                  href={l.href}
                  className="group relative block overflow-hidden rounded-full px-4 py-2 text-sm font-semibold text-espresso/75 transition-colors hover:text-espresso"
                >
                  <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{l.label}</span>
                  <span aria-hidden className="absolute inset-x-4 top-2 block translate-y-[150%] text-orange transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
                    {l.label}
                  </span>
                </ScrollLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic>
              <a
                href={SITE.phoneHref}
                className="hidden min-h-11 items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-espresso sm:inline-flex"
              >
                <Phone size={14} aria-hidden /> Call
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-white lg:hidden"
            >
              <span className={`absolute h-0.5 w-5 bg-espresso transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-0.5 w-5 bg-espresso transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white px-6 pb-10 pt-28 text-espresso lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ScrollLink
                      href={l.href}
                      onNavigate={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-1 font-display text-5xl font-medium tracking-[-0.01em] sm:text-6xl"
                    >
                      <span className="font-sans text-sm font-bold text-orange">0{i + 1}</span>
                      {l.label}
                    </ScrollLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }} className="space-y-1 text-sm font-semibold">
              <a href={SITE.phoneHref} className="block text-2xl font-bold text-orange">{SITE.phoneDisplay}</a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="block underline underline-offset-4">
                {SITE.instagramHandle}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
