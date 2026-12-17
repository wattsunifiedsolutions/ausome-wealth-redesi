const PACKAGES = ["prestige", "legacy", "alliance"] as const;
type PackageKey = (typeof PACKAGES)[number];

const FUNNEL_BASE = "https://funnel.downrightausomewealth.com/payment-page";

function isPackage(value: string | null | undefined): value is PackageKey {
  return !!value && (PACKAGES as readonly string[]).includes(value);
}

/**
 * Approximate vertical offset of the funnel's "Your details" block, measured
 * from the top of the embedded document. The funnel reflows at narrower
 * widths, so the offset grows as the iframe gets narrower.
 */
function detailsOffset(iframeWidth: number): number {
  if (iframeWidth >= 1100) return 1050;
  if (iframeWidth >= 900) return 1120;
  if (iframeWidth >= 700) return 1240;
  if (iframeWidth >= 560) return 1320;
  return 1460;
}

function funnelUrl(key: PackageKey): string {
  return FUNNEL_BASE + "?package=" + key;
}

export function installCreditCheckout() {
  const root = document.getElementById("main");
  if (!root || !root.classList.contains("cc-page")) return;
  if (root.dataset["ccWired"] === "1") return;
  root.dataset["ccWired"] = "1";

  const frame = root.querySelector<HTMLIFrameElement>("#cc-checkout");
  const cards = Array.from(root.querySelectorAll<HTMLButtonElement>(".cc-pkg"));
  if (!frame || !cards.length) return;

  const nameEl = root.querySelector<HTMLElement>("#cc-summary-name");
  const dueEl = root.querySelector<HTMLElement>("#cc-summary-due");
  const thenEl = root.querySelector<HTMLElement>("#cc-summary-then");

  const announce = (key: PackageKey) => {
    try {
      frame.contentWindow?.postMessage({ type: "dra-package", package: key }, "*");
    } catch {
      /* cross-origin frame not ready yet; the load handler retries */
    }
  };

  const applySelection = (key: PackageKey, scroll: boolean) => {
    const active = cards.find((card) => card.dataset["package"] === key) ?? cards[0];
    if (!active) return;

    cards.forEach((card) => {
      const selected = card === active;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
      const state = card.querySelector<HTMLElement>(".cc-pkg-state");
      if (state) state.textContent = selected ? "Selected package" : "Select package";
    });

    if (nameEl) nameEl.textContent = active.dataset["name"] ?? "";
    if (dueEl) dueEl.textContent = active.dataset["due"] ?? "";
    if (thenEl) thenEl.textContent = active.dataset["then"] ?? "";

    const nextSrc = funnelUrl(key);
    if (frame.getAttribute("src") !== nextSrc) {
      frame.setAttribute("src", nextSrc);
    } else {
      announce(key);
    }

    if (!scroll) return;

    // Scroll the OUTER page so the embedded "Your details" area lands at the
    // top of the viewport. Never scroll to the package cards themselves.
    const frameTop = frame.getBoundingClientRect().top + window.scrollY;
    const target = frameTop + detailsOffset(frame.clientWidth);
    window.scrollTo({
      top: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  frame.addEventListener("load", () => {
    const key = cards.find((card) => card.classList.contains("is-selected"))?.dataset[
      "package"
    ];
    if (isPackage(key)) announce(key);
  });

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset["package"];
      if (!isPackage(key)) return;
      applySelection(key, true);
    });
  });

  // Preselect from ?package= on /credit-checkout itself.
  let requested: string | null = null;
  try {
    requested = new URLSearchParams(window.location.search).get("package");
  } catch {
    requested = null;
  }
  applySelection(isPackage(requested) ? requested : "prestige", false);
}
