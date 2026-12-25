"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, DISHES, type CategoryId, type Dish } from "@/lib/menu";
import { SITE } from "@/lib/site";
import { Tilt } from "@/components/ui/Tilt";
import { DishIllustration } from "@/components/ui/DishIllustration";
import { Eyebrow, FadeUp, RevealLines } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Menu() {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const list = active === "all" ? DISHES : DISHES.filter((d) => d.category === active);

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-white px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>The Menu</Eyebrow>
            <RevealLines
              lines={[<>Pick your</>, <><span className="italic font-normal text-orange">craving.</span></>]}
              className="mt-5 font-display text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.86] tracking-[-0.02em] text-espresso"
            />
          </div>
          <FadeUp className="max-w-sm text-espresso/65">
            A taste of what&apos;s cooking. For today&apos;s full menu and prices, ask at the counter or{" "}
            <a href={SITE.phoneHref} className="font-bold text-orange underline underline-offset-4">give us a call</a>.
          </FadeUp>
        </div>

        <div
          role="group"
          aria-label="Filter menu by category"
          className="sticky top-20 z-20 -mx-5 mt-12 flex gap-2 overflow-x-auto bg-white/90 px-5 py-3 [scrollbar-width:none] md:static md:mx-0 md:flex-wrap md:bg-transparent md:px-0 md:py-0"
        >
          {CATEGORIES.map((c) => {
            const on = active === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(c.id)}
                className={`relative min-h-11 shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-300 ${on ? "text-white" : "text-espresso/70 hover:text-espresso"}`}
              >
                {on && (
                  <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-orange" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                )}
                {!on && <span className="absolute inset-0 rounded-full border border-line bg-white" />}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((d, i) => (
              <motion.li
                key={d.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 6) * 0.035, duration: 0.5, ease: EASE } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ layout: { duration: 0.5, ease: EASE } }}
              >
                <DishCard dish={d} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-10 text-center text-xs text-espresso/45">
          Dish photos are representative and may differ from how we plate. Prices are shared in-store.
        </p>
      </div>
    </section>
  );
}

const CAT_LABEL: Record<CategoryId, string> = { south: "South Indian", chinese: "Chinese", fast: "Fast Food", main: "Main Course", drinks: "Beverages" };
const FLOAT_COLORS: Record<CategoryId, string[]> = {
  south: ["#3e8a2a", "#d63a1f", "#e9b44c"],
  chinese: ["#5fae3a", "#d96b32", "#a8160c"],
  fast: ["#e9b44c", "#d63a1f", "#3e8a2a"],
  main: ["#d96b32", "#e9b44c", "#3e8a2a"],
  drinks: ["#e9b44c", "#d96b32", "#9ccf6a"],
};

function DishCard({ dish }: { dish: Dish }) {
  const colors = FLOAT_COLORS[dish.category];
  return (
    <Tilt className="group h-full rounded-[28px]" max={6}>
      <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-30px_rgba(23,17,14,0.35)]">
        <div className="relative m-2 aspect-[5/4] overflow-hidden rounded-[22px] bg-sand">
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.07]">
            {dish.image ? (
              <Image src={dish.image} alt={`${dish.name} at The South Cafe, Ratlam`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" quality={60} className="object-cover" />
            ) : dish.illustration ? (
              <DishIllustration kind={dish.illustration} />
            ) : null}
          </div>

          {/* ingredients that float up on hover */}
          {colors.map((c, i) => (
            <span
              key={i}
              aria-hidden
              className="pointer-events-none absolute block translate-y-8 rounded-full opacity-0 shadow-sm transition-all duration-700 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100"
              style={{
                background: c,
                width: 10 + i * 5,
                height: i === 1 ? 6 + i * 2 : 10 + i * 5,
                right: `${12 + i * 12}%`,
                top: `${16 + i * 18}%`,
                rotate: `${i * 40}deg`,
                transitionDelay: `${i * 60}ms`,
              }}
            />
          ))}

          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-espresso">{CAT_LABEL[dish.category]}</span>
            {dish.tag && <span className="rounded-full bg-orange px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">{dish.tag}</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
          <h3 className="font-display text-2xl font-medium tracking-[-0.01em] text-espresso">{dish.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/60">{dish.description}</p>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange">Price at the counter</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-espresso transition-all duration-500 group-hover:rotate-45 group-hover:border-orange group-hover:bg-orange group-hover:text-white" aria-hidden>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </span>
          </div>
        </div>
      </article>
    </Tilt>
  );
}
