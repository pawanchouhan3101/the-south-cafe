import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE, SITE_URL } from "@/lib/site";
import { CATEGORIES, DISHES } from "@/lib/menu";
import { FAQS } from "@/lib/faq";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const DESCRIPTION =
  "The South Cafe, Sailana Road, near Government Medical College, Ratlam: the cafe for authentic South Indian food in Ratlam. Crispy masala dosa, idli, vada and uttapam, plus Chinese, pizza, pasta, North Indian main course, shakes, juices and mocktails.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The South Cafe, Ratlam | Best South Indian Food, Dosa & Cafe on Sailana Road",
    template: "%s | The South Cafe, Ratlam",
  },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "The South Cafe",
    "The South Cafe Ratlam",
    "cafe in Ratlam",
    "best cafe in Ratlam",
    "South Indian food in Ratlam",
    "South Indian restaurant Ratlam",
    "masala dosa Ratlam",
    "dosa in Ratlam",
    "idli vada Ratlam",
    "restaurant in Ratlam",
    "family restaurant Ratlam",
    "Chinese food Ratlam",
    "pizza in Ratlam",
    "shakes and mocktails Ratlam",
    "Sailana Road restaurant",
    "cafe near Medical College Ratlam",
    "hangout place in Ratlam",
  ],
  category: "restaurant",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "The South Cafe, Ratlam | South Indian Food, Dosa & More",
    description: "Cravings meet culture. Authentic South Indian, Chinese, fast food, main course and mocktails on Sailana Road, near Medical College, Ratlam.",
    url: "/",
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/food/dosa.jpg", width: 1600, height: 1067, alt: "Masala dosa with chutneys at The South Cafe, Ratlam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The South Cafe, Ratlam",
    description: "Authentic South Indian food, Chinese, pizza, main course and mocktails on Sailana Road, Ratlam.",
    images: ["/food/dosa.jpg"],
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into these env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "IN-MP",
    "geo.placename": "Ratlam",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

const MENU_SECTIONS = CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
  "@type": "MenuSection",
  name: c.label,
  hasMenuItem: DISHES.filter((d) => d.category === c.id).map((d) => ({
    "@type": "MenuItem",
    name: d.name,
    description: d.description,
    ...(d.image ? { image: `${SITE_URL}${d.image}` } : {}),
  })),
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Restaurant", "CafeOrCoffeeShop"],
      "@id": `${SITE_URL}/#restaurant`,
      name: SITE.name,
      alternateName: ["South Cafe Ratlam", "The South Cafe Ratlam"],
      slogan: SITE.tagline,
      description: DESCRIPTION,
      url: `${SITE_URL}/`,
      telephone: SITE.phoneE164,
      image: [`${SITE_URL}/food/dosa.jpg`, `${SITE_URL}/food/dosa-leaf.jpg`, `${SITE_URL}/food/idli-vada.jpg`],
      logo: `${SITE_URL}/favicon.ico`,
      servesCuisine: ["South Indian", "Chinese", "North Indian", "Fast Food", "Cafe", "Beverages"],
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.streetAddress,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: "IN",
      },
      areaServed: { "@type": "City", name: "Ratlam" },
      hasMap: SITE.mapsSearch,
      acceptsReservations: true,
      currenciesAccepted: "INR",
      hasMenu: { "@type": "Menu", name: "The South Cafe Menu", url: `${SITE_URL}/#menu`, hasMenuSection: MENU_SECTIONS },
      sameAs: [SITE.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#restaurant` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
