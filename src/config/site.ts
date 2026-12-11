/**
 * Site-wide settings. The business name is a placeholder until the client
 * provides one. Change `name` here — header, footer, titles, and sentences
 * read it from this file. After a rename, regenerate the share image and
 * icons: `python3 scripts/generate-placeholders.py`.
 */
const name = "Aurelle Beauty";

/** Obvious stand-in. Not a real Cal.com account. */
export const BOOKING_URL_PLACEHOLDER = "https://cal.com/your-username/appointment";

/**
 * Obvious stand-in. A Stripe Payment Link is a public URL, not a secret.
 * Never put a Stripe secret key in this file or anywhere else in the repo.
 */
export const DEPOSIT_URL_PLACEHOLDER = "https://buy.stripe.com/placeholder_deposit";

export const site = {
  name,
  description: `${name} does makeup for weddings, bridal parties, and events. A trial sets the look before the day.`,
  /** Production origin, no trailing slash. Empty until the client supplies a domain. */
  url: "",
  bookingUrl: BOOKING_URL_PLACEHOLDER,
  depositUrl: DEPOSIT_URL_PLACEHOLDER,
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  index: string;
  name: string;
  summary: string;
  priceMarker: string;
  includesMarker: string;
  durationMarker: string;
  extraMarkers?: readonly string[];
};

export const services: Service[] = [
  {
    index: "01",
    name: "Bridal makeup",
    summary:
      "A trial and the wedding day. The trial is where the look is set, including how it reads in daylight and in photographs. The wedding day follows that plan.",
    priceMarker: "[Client to supply: bridal makeup price]",
    includesMarker: "[Client to supply: what the appointment includes]",
    durationMarker: "[Client to supply: duration]",
  },
  {
    index: "02",
    name: "Bridal party",
    summary:
      "Makeup for bridesmaids, mothers, and family getting ready in the same place. The order of appointments follows who needs to be ready first.",
    priceMarker: "[Client to supply: bridal party price]",
    includesMarker: "[Client to supply: what the appointment includes]",
    durationMarker: "[Client to supply: duration]",
    extraMarkers: ["[Client to supply: how many people a bridal-party booking covers]"],
  },
  {
    index: "03",
    name: "Event makeup",
    summary:
      "For dinners, ceremonies, portraits, and other events. The appointment includes the look and a short note on how to refresh it if the event runs long.",
    priceMarker: "[Client to supply: event makeup price]",
    includesMarker: "[Client to supply: what the appointment includes]",
    durationMarker: "[Client to supply: duration]",
  },
  {
    index: "04",
    name: "Lesson",
    summary:
      "A one-to-one lesson in application. You can bring the products you already use.",
    priceMarker: "[Client to supply: lesson price]",
    includesMarker: "[Client to supply: what the appointment includes]",
    durationMarker: "[Client to supply: duration]",
  },
];

export type PortfolioImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Shown on the home page. The rest are for the portfolio page. */
  home: boolean;
};

export const portfolio: PortfolioImage[] = [
  {
    src: "/images/portfolio/01.jpg",
    width: 864,
    height: 1080,
    alt: "A woman in an ivory veil and lace gown with soft rose lip color, pink blush, and natural brows in daylight.",
    caption: "Bridal, daylight",
    home: true,
  },
  {
    src: "/images/portfolio/02.jpg",
    width: 864,
    height: 1152,
    alt: "A woman in a black blazer and gold drop earrings with berry lipstick and softly contoured cheeks in warm evening light.",
    caption: "Evening event",
    home: true,
  },
  {
    src: "/images/portfolio/03.jpg",
    width: 1024,
    height: 1024,
    alt: "Close-up of rosy blush across a cheek and muted rose satin lipstick in soft natural light.",
    caption: "Lip and cheek",
    home: true,
  },
  {
    src: "/images/portfolio/04.jpg",
    width: 864,
    height: 1080,
    alt: "Three women in ivory and blush satin robes smiling around a pale table with a gold compact, an open blush pot, and a makeup brush.",
    caption: "Bridal party",
    home: true,
  },
  {
    src: "/images/portfolio/05.jpg",
    width: 1152,
    height: 768,
    alt: "A hand in a black blazer holding a brush to apply blush to a woman in an ivory blouse, beside a row of brushes, a gold compact, and loose blush powder on a table.",
    caption: "Getting ready",
    home: false,
  },
  {
    src: "/images/portfolio/06.jpg",
    width: 864,
    height: 1080,
    alt: "A woman with her brown hair in a loose updo and an ivory linen strap, wearing sheer neutral makeup and soft rose lips in bright daylight.",
    caption: "Daytime",
    home: false,
  },
];

export const images = {
  hero: {
    src: "/images/hero/hero.jpg",
    width: 864,
    height: 680,
    alt: "A gold compact, an open pot of blush, and a black-handled brush on ivory linen, in window light.",
    avif: "/images/hero/hero-560.avif 560w, /images/hero/hero.avif 864w",
    webp: "/images/hero/hero-560.webp 560w, /images/hero/hero.webp 864w",
    jpg: "/images/hero/hero-560.jpg 560w, /images/hero/hero.jpg 864w",
    sizes: "(min-width: 1024px) 48vw, (min-width: 768px) 46vw, 100vw",
  },
  portrait: {
    src: "/images/about/portrait.jpg",
    width: 864,
    height: 1152,
    alt: "Hands arranging four black-and-gold makeup brushes in a linen brush roll beside a closed gold compact and an open pot of pink blush in window light.",
    caption: "The kit",
  },
  servicesBanner: {
    src: "/images/services/banner.jpg",
    width: 1152,
    height: 768,
    alt: "Four makeup brushes with black handles and gold ferrules, a closed gold compact, and a dish of blush powder on a pale surface.",
    avif: "/images/services/banner-768.avif 768w, /images/services/banner.avif 1152w",
    webp: "/images/services/banner-768.webp 768w, /images/services/banner.webp 1152w",
    jpg: "/images/services/banner-768.jpg 768w, /images/services/banner.jpg 1152w",
    sizes: "(min-width: 1376px) 80rem, (min-width: 1024px) calc(100vw - 6rem), (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2rem)",
  },
  og: {
    src: "/images/og/og.jpg",
    width: 1200,
    height: 630,
    alt: `${name}. Makeup for weddings and events.`,
  },
} as const;

export function isBookingConfigured(url: string): boolean {
  if (!url || url === BOOKING_URL_PLACEHOLDER) return false;
  try {
    const parsed = new URL(url);
    const segments = parsed.pathname.split("/").filter(Boolean);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "cal.com" || parsed.hostname === "www.cal.com") &&
      segments.length > 0 &&
      !segments.includes("your-username")
    );
  } catch {
    return false;
  }
}

export function isDepositConfigured(url: string): boolean {
  if (!url || url === DEPOSIT_URL_PLACEHOLDER) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname === "buy.stripe.com" &&
      parsed.pathname.length > 1 &&
      !parsed.pathname.toLowerCase().includes("placeholder")
    );
  } catch {
    return false;
  }
}

/** Cal.com embed `calLink` is the path without the leading slash. */
export function calLinkFromUrl(url: string): string {
  const parsed = new URL(url);
  return parsed.pathname.replace(/^\//, "");
}
