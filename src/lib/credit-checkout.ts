const PACKAGES = ["prestige", "legacy", "alliance"] as const;
type PackageKey = (typeof PACKAGES)[number];

const FUNNEL_BASE = "https://funnel.downrightausomewealth.com/payment-page";

function isPackage(value: string | null | undefined): value is PackageKey {
  return !!value && (PACKAGES as readonly string[]).includes(value);
}

/**
 * /credit-checkout leads with the DRA branding and a "Continue to Secure
 * Checkout" button, then embeds the funnel payment page below it.
 *
 * The funnel sets `X-Frame-Options: sameorigin` (and sits behind a bot
 * challenge), so the embed can be refused by the browser. The button is the
 * guaranteed path to checkout — it opens the same funnel URL in a new tab —
 * so the page never dead-ends on a blank frame.
 *
 * Both the button and the iframe receive the optional `?package=` preselect.
 */
export function installCreditCheckout() {
  const root = document.getElementById("main");
  if (!root || !root.classList.contains("cc-page")) return;
  if (root.dataset["ccWired"] === "1") return;
  root.dataset["ccWired"] = "1";

  let requested: string | null = null;
  try {
    requested = new URLSearchParams(window.location.search).get("package");
  } catch {
    requested = null;
  }

  const nextSrc = isPackage(requested) ? FUNNEL_BASE + "?package=" + requested : FUNNEL_BASE;

  const frame = root.querySelector<HTMLIFrameElement>("#cc-checkout");
  if (frame && frame.getAttribute("src") !== nextSrc) frame.setAttribute("src", nextSrc);

  const button = root.querySelector<HTMLAnchorElement>("#cc-continue");
  if (button && button.getAttribute("href") !== nextSrc) button.setAttribute("href", nextSrc);
}
