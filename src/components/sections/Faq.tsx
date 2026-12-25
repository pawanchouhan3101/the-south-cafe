import { Plus } from "lucide-react";
import { FAQS } from "@/lib/faq";
import { Eyebrow, RevealLines } from "@/components/ui/Reveal";

/** Plain <details> so every answer is in the HTML for search engines, even closed. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-white px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow>Good to know</Eyebrow>
          <RevealLines
            lines={[<span id="faq-title" key="t">Questions,</span>, <span key="a" className="italic font-normal text-gold-deep">answered.</span>]}
            className="mt-5 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.02em] text-espresso"
          />
          <p className="mt-6 max-w-sm text-espresso/60">
            Everything people ask about The South Cafe, the South Indian cafe on Sailana Road, Ratlam.
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties} className="group py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.01em] text-espresso transition-colors group-hover:text-orange md:text-2xl">
                  {q}
                </h3>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-orange transition-transform duration-300 group-open:rotate-45">
                  <Plus size={18} aria-hidden />
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-espresso/65">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
