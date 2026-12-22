import { pages } from "../content/dra-pages";
import { shareImageFor, shareImageUrl } from "./share-images";

/**
 * Per-route document head: title, description, canonical URL and the
 * page-specific social share image (og:image / twitter:image).
 *
 * `og:type` and `twitter:card` are supplied once by the root route head, so
 * they are intentionally not repeated here.
 */
export function pageHead(name: string) {
  const brand = "DRA Tax & Financial Solutions";
  const topics: Record<string, [string, string]> = {
    services: [
      "Services",
      "Explore tax preparation and credit services with Deneshia Renee in Buford, GA, and find the right support for your financial goals.",
    ],
    index: [
      "",
      "Explore tax preparation, credit repair and financial education with Deneshia Renee in Buford, GA. Find the service that fits your goals.",
    ],
    "tax-services": [
      "Tax Preparation",
      "Review tax preparation services, pricing and planning support for filing your return in Buford, GA.",
    ],
    "credit-repair": [
      "Credit Repair",
      "Learn how to review your credit report, dispute errors and build better credit habits with guidance from Deneshia Renee.",
    ],
    "tax-mentorship": [
      "Tax Mentorship",
      "Explore one on one mentorship, professional tax software and launch support for aspiring tax professionals.",
    ],
    "tax-mentorship-enroll": [
      "Tax Business Mentorship",
      "Book your Tier 1 mentorship call and get tax business mentorship, professional tax software, training, and setup support to prepare your first client returns.",
    ],
    "book-tax-consultation": [
      "Book a Tax Consultation",
      "Schedule a tax consultation with Deneshia Renee in Buford, GA and choose a date and time that works for you.",
    ],
    "book-a-consultation": [
      "Book a Consultation",
      "Schedule a 30 minute consultation to discuss tax preparation, credit questions and your next financial step.",
    ],
    about: [
      "About Deneshia Renee",
      "Meet Deneshia Renee and learn how she helps individuals and families in Buford, GA, with taxes, credit and financial education.",
    ],
    contact: [
      "Contact",
      "Find the phone number, email and Buford, GA office address, or book a consultation with Deneshia Renee.",
    ],
    resources: [
      "Digital Resources",
      "Browse digital guides and tools for reviewing your credit, preparing to buy a home and planning your next steps.",
    ],
    testimonials: [
      "Client Testimonials",
      "Read what clients share about their experience working with Deneshia Renee and her team.",
    ],
    faq: [
      "Frequently Asked Questions",
      "Find answers to common questions about services and how to get started.",
    ],
  };
  const topic = topics[name];
  const label =
    topic?.[0] ??
    pages[name]!.title.replace(/&amp;/gi, "&")
      .replace(/Down Right Ausome Wealth|DRA Tax & Financial Solutions/gi, "")
      .replace(/^[\s|–—-]+|[\s|–—-]+$/g, "");
  const title =
    name === "payment"
      ? "Payment | Down Right Ausome Wealth"
      : name === "index"
        ? brand + " | Buford, GA"
        : label
          ? label + " | " + brand
          : brand;
  // Pages whose meta description should stand alone (no brand prefix) so the
  // whole snippet stays inside the recommended length.
  const descriptionOverride: Record<string, string> = {
    "tax-mentorship-enroll": topic
      ? topic[1]
      : "Book your Tier 1 mentorship call and get tax business mentorship, professional tax software, training, and setup support to prepare your first client returns.",
  };
  const description =
    descriptionOverride[name] ??
    (topic
      ? brand + ". " + topic[1]
      : brand + " | " + label + ". View details and contact our team with questions.");
  const canonical =
    "https://downrightausomewealth.com/" +
    (name === "index"
      ? ""
      : name === "credit-resources"
        ? "credit-services"
        : name === "tax-services"
          ? "tax-preparation"
          : name);
  const share = shareImageFor(name);
  const shareUrl = shareImageUrl(name);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DRA Tax & Financial Solutions" },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:image", content: shareUrl },
      { property: "og:image:type", content: share.type },
      { property: "og:image:width", content: String(share.width) },
      { property: "og:image:height", content: String(share.height) },
      { property: "og:image:alt", content: share.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareUrl },
      { name: "twitter:image:alt", content: share.alt },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      ...(name === "index"
        ? [
            {
              rel: "preload",
              as: "image",
              type: "image/webp",
              href: "/assets/deneshia-hero-scene.webp",
              media: "(min-width: 700px)",
              fetchPriority: "high" as const,
            },
            {
              rel: "preload",
              as: "image",
              type: "image/webp",
              href: "/assets/deneshia-hero.webp",
              media: "(width < 700px)",
              fetchPriority: "high" as const,
            },
          ]
        : []),
      { rel: "stylesheet", href: pages[name]!.css },
      { rel: "canonical", href: canonical },
    ],
  };
}
