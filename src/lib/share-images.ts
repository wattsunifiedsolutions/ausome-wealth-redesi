/**
 * Per-route social share images.
 *
 * Every file listed here already ships in `public/assets`, so the absolute
 * URL resolves on the published domain without adding new media. Each live
 * route gets its own page-relevant image; no two routes share one.
 */
export type ShareImage = {
  file: string;
  alt: string;
  type: string;
  width: number;
  height: number;
};

export const SHARE_IMAGE_ORIGIN = "https://downrightausomewealth.com/assets/";

const SHARE_IMAGES: Record<string, ShareImage> = {
  index: {
    file: "deneshia-hero-scene.webp",
    alt: "Deneshia Renee of DRA Tax & Financial Solutions at her desk",
    type: "image/webp",
    width: 1500,
    height: 500,
  },
  services: {
    file: "office-background.webp",
    alt: "DRA Tax & Financial Solutions office workspace",
    type: "image/webp",
    width: 1774,
    height: 887,
  },
  promotions: {
    file: "waitlist-banner.webp",
    alt: "DRA Tax & Financial Solutions seasonal promotions banner",
    type: "image/webp",
    width: 1920,
    height: 730,
  },
  about: {
    file: "meet-deneshia.webp",
    alt: "Deneshia Renee, founder and CEO of DRA Tax & Financial Solutions",
    type: "image/webp",
    width: 750,
    height: 983,
  },
  "tax-services": {
    file: "tax-standing-desktop.webp",
    alt: "Deneshia Renee preparing tax returns for DRA clients",
    type: "image/webp",
    width: 1600,
    height: 533,
  },
  "tax-preparation": {
    file: "tax-standing-mobile.webp",
    alt: "Deneshia Renee of DRA Tax & Financial Solutions in her office",
    type: "image/webp",
    width: 780,
    height: 520,
  },
  "thank-you": {
    file: "our-approach-feature.webp",
    alt: "Your credit, your control checklist from DRA ",
    type: "image/webp",
    width: 1040,
    height: 693,
  },
  "privacy-policy": {
    file: "video-poster.jpg",
    alt: "Deneshia Renee of DRA Tax & Financial Solutions",
    type: "image/jpeg",
    width: 1188,
    height: 628,
  },
  contact: {
    file: "tax-office-scene.webp",
    alt: "DRA Tax & Financial Solutions office scene",
    type: "image/webp",
    width: 1600,
    height: 533,
  },
  faq: {
    file: "trust-expertise-feature.webp",
    alt: "DRA Tax & Financial Solutions expertise and guidance",
    type: "image/webp",
    width: 1040,
    height: 693,
  },
  "book-a-consultation": {
    file: "tax-showcase-feature.webp",
    alt: "DRA consultation and financial planning session",
    type: "image/webp",
    width: 1040,
    height: 693,
  },
  "terms-of-service": {
    file: "hero-sunset.webp",
    alt: "DRA Tax & Financial Solutions brand landscape",
    type: "image/webp",
    width: 2172,
    height: 724,
  },
  disclaimer: {
    file: "credit-choice-section.webp",
    alt: "DRA credit restoration service choices",
    type: "image/webp",
    width: 2384,
    height: 1008,
  },
  resources: {
    file: "resource-books.webp",
    alt: "DRA digital resource library books",
    type: "image/webp",
    width: 1500,
    height: 500,
  },
  "credit-repair": {
    file: "credit-services-hero-desk.webp",
    alt: "DRA credit restoration desk workspace",
    type: "image/webp",
    width: 1671,
    height: 941,
  },
  "tax-mentorship": {
    file: "tax-deneshia-seated.webp",
    alt: "Deneshia Renee in the premium gold arch portrait for DRA Tax Mentorship",
    type: "image/webp",
    width: 814,
    height: 1450,
  },
  "interior-review": {
    file: "meet-deneshia-scene.webp",
    alt: "Deneshia Renee meeting with a DRA client",
    type: "image/webp",
    width: 1500,
    height: 500,
  },
  "diy-credit-repair": {
    file: "diy-hero-approved.webp",
    alt: "DRA Assisted Credit Repair Program",
    type: "image/webp",
    width: 1500,
    height: 844,
  },
  "full-service-credit-repair": {
    file: "program-prestige.webp",
    alt: "DRA Prestige full service credit restoration program",
    type: "image/webp",
    width: 1920,
    height: 1280,
  },
  "tax-mentorship-enroll": {
    file: "mentorship-hero-bg.jpg",
    alt: "DRA tax mentorship enrollment",
    type: "image/jpeg",
    width: 1024,
    height: 572,
  },
  "tax-request": {
    file: "tax-deneshia-desktop.webp",
    alt: "DRA tax preparation intake",
    type: "image/webp",
    width: 1600,
    height: 533,
  },
  payment: {
    file: "hero-credit-real.webp",
    alt: "DRA secure payment",
    type: "image/webp",
    width: 1200,
    height: 799,
  },
  "credit-checkout": {
    file: "dra-nav-logo.webp",
    alt: "DRA Tax & Financial Solutions",
    type: "image/webp",
    width: 420,
    height: 223,
  },
  "credit-onboarding": {
    file: "audience-credit.webp",
    alt: "DRA credit onboarding welcome",
    type: "image/webp",
    width: 900,
    height: 600,
  },
};

/** Share image for a page name, falling back to the home hero. */
export function shareImageFor(name: string): ShareImage {
  return SHARE_IMAGES[name] ?? SHARE_IMAGES[name === "tax-preparation" ? "tax-services" : "index"]!;
}

/** Absolute URL for the page's share image. */
export function shareImageUrl(name: string): string {
  return SHARE_IMAGE_ORIGIN + shareImageFor(name).file;
}
