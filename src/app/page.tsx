import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Intro } from "@/components/sections/Intro";
import { KitchenReel } from "@/components/sections/KitchenReel";
import { Showcase } from "@/components/sections/Showcase";
import { Menu } from "@/components/sections/Menu";
import { DosaExperience } from "@/components/sections/DosaExperience";
import { Ambience } from "@/components/sections/Ambience";
import { WhyUs } from "@/components/sections/WhyUs";
import { Gallery } from "@/components/sections/Gallery";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-orange focus:text-white focus:px-4 focus:py-2">
        Skip to menu
      </a>
      <Preloader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Showcase />
        <Menu />
        <KitchenReel />
        <DosaExperience />
        <Ambience />
        <WhyUs />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
