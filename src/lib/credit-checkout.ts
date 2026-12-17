const PACKAGES = ["prestige", "legacy", "alliance"] as const;
type PackageKey = (typeof PACKAGES)[number];

const FUNNEL_BASE = "https://funnel.downrightausomewealth.com/payment-page";

function isPackage(value: string | null | undefined): value is PackageKey {
  return !!value && (PACKAGES as readonly string[]).includes(value);
}

/**
 * /credit-checkout is a single full-page embed of the funnel payment page.
 * The funnel owns the header, packages, included list, details form, summary
 * and payment fields, so the only thing this page does is forward an optional
 * ?package= preselect into the embedded document.
 */
export function installCreditCheckout() {
  const root = document.getElementById("main");
  if (!root || !root.classList.contains("cc-page")) return;
  if (root.dataset["ccWired"] === "1") return;
  root.dataset["ccWired"] = "1";

  const frame = root.querySelector<HTMLIFrameElement>("#cc-checkout");
  if (!frame) return;

  let requested: string | null = null;
  try {
    requested = new URLSearchParams(window.location.search).get("package");
  } catch {
    requested = null;
  }

  const nextSrc = isPackage(requested) ? FUNNEL_BASE + "?package=" + requested : FUNNEL_BASE;
  if (frame.getAttribute("src") !== nextSrc) frame.setAttribute("src", nextSrc);
}
