"use client";

import Image from "next/image";
import { Heart, Play } from "lucide-react";
import { SITE } from "@/lib/site";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MagneticButton } from "@/components/ui/Magnetic";
import { RevealLines } from "@/components/ui/Reveal";

type Tile =
  | { kind: "photo"; src: string; alt: string; label: string; tall?: boolean; reel?: boolean }
  | { kind: "note"; title: string; body: string; tone: "orange" | "gold" | "olive"; tall?: boolean };

const TILES: Tile[] = [
  { kind: "photo", src: "/food/dosa.jpg", alt: "Close-up of a masala dosa with chutneys", label: "Food close-ups", tall: true, reel: true },
  { kind: "photo", src: "/food/shake.jpg", alt: "Thick chocolate shake", label: "Shakes" },
  { kind: "note", title: "Fresh off the tawa", body: "Watch our dosas being made in our Reels.", tone: "orange" },
  { kind: "photo", src: "/food/mocktails.jpg", alt: "Three colourful mocktails", label: "Mocktails", tall: true },
  { kind: "photo", src: "/food/banana-leaf-meal.jpg", alt: "South Indian meal on a banana leaf", label: "South Indian" },
  { kind: "photo", src: "/food/coffee-cups.jpg", alt: "Coffee cups on a wooden tray", label: "Coffee" },
  { kind: "note", title: "Courtyard evenings", body: "Real ambience shots and friends' table moments are on our feed.", tone: "olive", tall: true },
  { kind: "photo", src: "/food/pav-bhaji.jpg", alt: "Pav with a bowl of bhaji", label: "Comfort food" },
  { kind: "photo", src: "/food/momos.jpg", alt: "Steamed dumplings in a bamboo basket", label: "Chinese" },
  { kind: "photo", src: "/food/spaghetti.jpg", alt: "Spaghetti with basil", label: "Pasta", reel: true },
];

const TONE = { orange: "bg-orange text-white", gold: "bg-gold text-espresso", olive: "bg-olive text-white" };

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="relative overflow-hidden bg-sand px-3 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center px-2 text-center">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-espresso transition-colors hover:border-orange"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-gold via-orange to-[#b3261e] p-[2px]">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-white text-espresso">
                <InstagramIcon size={16} />
              </span>
            </span>
            {SITE.instagramHandle}
          </a>
          <RevealLines
            lines={[<>Follow our</>, <><span className="italic font-normal text-orange">food journey.</span></>]}
            className="mt-6 font-display text-[clamp(2.8rem,8vw,7rem)] font-medium leading-[0.88] tracking-[-0.02em] text-espresso"
          />
        </div>

        {/* masonry via CSS columns: one copy of each tile, 2 columns on mobile, 3 on desktop */}
        <div className="mt-14 columns-2 gap-3 md:columns-3 md:gap-5">
          {TILES.map((t, i) => (
            <div key={i} className="mb-3 break-inside-avoid md:mb-5">
              <GalleryTile tile={t} />
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4">
          <MagneticButton href={SITE.instagram} external icon={<InstagramIcon size={18} />}>
            Follow Our Food Journey
          </MagneticButton>
          <p className="text-xs text-espresso/45">Food photos shown here are representative. Our real posts live on Instagram.</p>
        </div>
      </div>
    </section>
  );
}

function GalleryTile({ tile }: { tile: Tile }) {
  const h = tile.tall ? "aspect-[4/5.6]" : "aspect-square";
  if (tile.kind === "note") {
    return (
      <a
        data-reveal
        href={SITE.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative flex ${h} flex-col justify-between overflow-hidden rounded-3xl p-5 md:p-7 ${TONE[tile.tone]}`}
      >
        <InstagramIcon size={26} />
        <div>
          <p className="font-display text-2xl font-medium leading-none md:text-4xl">{tile.title}</p>
          <p className="mt-3 text-sm opacity-80">{tile.body}</p>
        </div>
        <span aria-hidden className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border-[18px] border-current opacity-10 transition-transform duration-700 ease-out-expo group-hover:scale-150" />
      </a>
    );
  }
  return (
    <a
      data-reveal="zoom"
      data-cursor="View"
      href={SITE.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block ${h} overflow-hidden rounded-3xl bg-line`}
      aria-label={`${tile.label}: view more on Instagram`}
    >
      <Image src={tile.src} alt={tile.alt} fill sizes="(min-width: 768px) 33vw, 50vw" quality={60} className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
      <div className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/40" />
      {tile.reel && (
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-espresso">
          <Play size={14} fill="currentColor" aria-hidden />
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center text-white justify-between p-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
        <span className="text-sm font-bold uppercase tracking-[0.15em]">{tile.label}</span>
        <Heart size={18} className="text-orange" fill="currentColor" aria-hidden />
      </div>
    </a>
  );
}
