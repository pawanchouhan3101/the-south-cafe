/**
 * The live domain. Set NEXT_PUBLIC_SITE_URL (e.g. https://thesouthcafe.in) when
 * deploying: canonical URL, sitemap, robots.txt and share previews all use it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE = {
  name: "The South Cafe",
  tagline: "A Taste Beyond Ordinary.",
  addressLines: [
    "Near Government Medical College,",
    "Sailana Road, Ratlam,",
    "Madhya Pradesh – 457001",
  ],
  streetAddress: "Near Government Medical College, Sailana Road",
  city: "Ratlam",
  region: "Madhya Pradesh",
  postalCode: "457001",
  phoneE164: "+919183863377",
  phoneDisplay: "+91 91838 63377",
  phoneHref: "tel:+919183863377",
  instagram: "https://www.instagram.com/thesouth.cafe/",
  instagramHandle: "@thesouth.cafe",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("The South Cafe, Sailana Road, Near Medical College, Ratlam, Madhya Pradesh 457001"),
  /** Pinned on the landmark: the cafe's own map pin is not verified yet. */
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Government Medical College, Sailana Road, Ratlam, Madhya Pradesh") +
    "&z=15&output=embed",
  openedOn: "9 December 2026",
} as const;

export const NAV_LINKS = [
  { href: "#showcase", label: "Signatures" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "The Dosa" },
  { href: "#ambience", label: "Ambience" },
  { href: "#visit", label: "Visit" },
] as const;
