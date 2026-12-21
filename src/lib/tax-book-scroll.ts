/**
 * Tax Preparation page: booking CTAs scroll smoothly to the in-page calendar
 * section (#book-tax) instead of navigating away from the page.
 */
export function installTaxBookScroll(root: HTMLElement): () => void {
  const onClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest('a[href="#book-tax"]');
    if (!link || !root.contains(link)) return;
    const section = root.querySelector<HTMLElement>("#book-tax");
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    if (window.history.replaceState) window.history.replaceState(null, "", "#book-tax");
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
