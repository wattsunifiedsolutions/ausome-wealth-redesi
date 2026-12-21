/**
 * Tax mentorship "See the business opportunity" animation.
 *
 * Scoped to that one section on /tax-mentorship: the three paid-return cards
 * rise in once when the section scrolls into view, their dollar figures count
 * up to the exact printed values, and the illustrative revenue eases between
 * totals. The calculation itself stays inline in the page markup.
 */
export function installTaxMentorshipAnim(): () => void {
  const section = Array.from(document.querySelectorAll<HTMLElement>("section.m6")).find((el) =>
    (el.textContent ?? "").includes("SEE THE BUSINESS OPPORTUNITY"),
  );
  if (!section) return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const figures = Array.from(section.querySelectorAll<HTMLElement>(".m6grid .m6card b"));
  const finals = figures.map((el) => el.textContent ?? "");
  const values = finals.map((text) => Number(text.replace(/[^0-9.]/g, "")) || 0);
  const money = (value: number) => "$" + Math.round(value).toLocaleString("en-US");

  let cancelled = false;
  const frames: number[] = [];
  const timers: number[] = [];

  const countUp = () => {
    figures.forEach((el, index) => {
      const final = finals[index] ?? "";
      if (reduce) {
        el.textContent = final;
        return;
      }
      const target = values[index] ?? 0;
      const start = performance.now() + index * 120;
      const duration = 1100;
      const step = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = money(target * eased);
        if (progress < 1) frames.push(requestAnimationFrame(step));
        else el.textContent = final;
      };
      frames.push(requestAnimationFrame(step));
    });
  };

  let observer: IntersectionObserver | null = null;
  if (reduce || !("IntersectionObserver" in window)) {
    section.classList.add("m6-anim-in", "m6-anim-done");
    figures.forEach((el, index) => {
      el.textContent = finals[index] ?? "";
    });
  } else {
    observer = new IntersectionObserver(
      (entries, source) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          source.unobserve(entry.target);
          section.classList.add("m6-anim-in");
          countUp();
          timers.push(window.setTimeout(() => section.classList.add("m6-anim-done"), 1000));
        });
      },
      { threshold: 0, rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(section);
  }

  // The illustrative total keeps its inline calculation; this only eases the shown value.
  const revenue = section.querySelector<HTMLElement>("#m6rev");
  const countInput = section.querySelector<HTMLInputElement>("#m6n");
  const feeInput = section.querySelector<HTMLInputElement>("#m6fee");
  let revenueFrame = 0;
  let shown = revenue ? Number((revenue.textContent ?? "").replace(/[^0-9.]/g, "")) || 0 : 0;

  const easeRevenue = () => {
    if (!revenue) return;
    const target = Number((revenue.textContent ?? "").replace(/[^0-9.]/g, "")) || 0;
    if (reduce) {
      shown = target;
      revenue.textContent = money(target);
      return;
    }
    const from = shown;
    const start = performance.now();
    const duration = 420;
    cancelAnimationFrame(revenueFrame);
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      shown = from + (target - from) * eased;
      revenue.textContent = money(shown);
      if (progress < 1) revenueFrame = requestAnimationFrame(step);
      else {
        shown = target;
        revenue.textContent = money(target);
      }
    };
    revenueFrame = requestAnimationFrame(step);
  };

  countInput?.addEventListener("input", easeRevenue);
  feeInput?.addEventListener("input", easeRevenue);

  return () => {
    cancelled = true;
    observer?.disconnect();
    frames.forEach((frame) => cancelAnimationFrame(frame));
    timers.forEach((timer) => window.clearTimeout(timer));
    cancelAnimationFrame(revenueFrame);
    countInput?.removeEventListener("input", easeRevenue);
    feeInput?.removeEventListener("input", easeRevenue);
  };
}
