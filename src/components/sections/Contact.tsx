"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, Navigation, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { useNearViewport } from "@/lib/hooks";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MagneticButton } from "@/components/ui/Magnetic";
import { Eyebrow, FadeUp, RevealLines } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Contact() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapNear = useNearViewport(mapRef, "400px");
  const head = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // the big "Come hungry." grows into place as the section arrives
      gsap.fromTo(head.current, { scale: 0.8, opacity: 0.25 }, {
        scale: 1, opacity: 1, ease: "none", transformOrigin: "left bottom",
        scrollTrigger: { trigger: head.current, start: "top bottom", end: "top 35%", scrub: 0.6 },
      });
    },
    { scope: head },
  );

  return (
    <section id="visit" aria-labelledby="visit-title" className="relative bg-white px-5 pb-16 pt-24 text-espresso md:px-8 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Visit Us</Eyebrow>
        <div ref={head} className="will-change-transform">
        <RevealLines
          lines={[<>Come</>, <>hungry<span className="text-orange">.</span></>]}
          className="mt-5 font-display text-[clamp(3.6rem,15vw,13rem)] font-medium leading-[0.8] tracking-[-0.02em]"
        />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <FadeUp className="flex flex-col gap-8">
            <address className="not-italic">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange">
                <MapPin size={14} aria-hidden /> Find us
              </p>
              <p className="mt-3 font-display text-3xl font-medium leading-tight">{SITE.name}</p>
              <p className="mt-2 text-lg leading-relaxed text-espresso/70">
                {SITE.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </p>
            </address>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-orange">
                <Phone size={14} aria-hidden /> Call
              </p>
              <a href={SITE.phoneHref} className="mt-3 block font-display text-3xl font-medium tracking-[-0.01em] transition-colors hover:text-orange md:text-4xl">
                {SITE.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-espresso/60">Call ahead for timings and table availability.</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton href={SITE.phoneHref} icon={<Phone size={16} aria-hidden />}>Call Now</MagneticButton>
              <MagneticButton href={SITE.mapsSearch} external variant="dark" icon={<Navigation size={16} aria-hidden />}>
                Get Directions
              </MagneticButton>
              <MagneticButton href={SITE.instagram} external variant="ghost" icon={<InstagramIcon size={16} />}>
                Instagram
              </MagneticButton>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div ref={mapRef} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-sand shadow-[0_40px_80px_-40px_rgba(23,17,14,0.35)] md:aspect-auto md:h-full md:min-h-[26rem]">
              {mapNear ? (
                <iframe
                  title="Map of Government Medical College, Sailana Road, Ratlam. The South Cafe is nearby."
                  src={SITE.mapsEmbed}
                  className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.35)_saturate(0.9)_contrast(1.05)]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-espresso/50">Loading map…</div>
              )}
              <p className="absolute left-4 top-4 max-w-[16rem] rounded-2xl bg-white px-4 py-2 text-xs font-semibold leading-snug text-espresso shadow-lg">
                Map shows Government Medical College. We&apos;re right nearby on Sailana Road.
              </p>
              <a
                href={SITE.mapsSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 rounded-full bg-espresso px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg"
              >
                Open in Google Maps
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
