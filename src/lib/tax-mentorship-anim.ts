/**
 * Tax mentorship "See the business opportunity" animation.
 *
 * Scoped to that one section on /tax-mentorship: the paid-return cards rise in
 * once when the section scrolls into view, their dollar figures count up to the
 * exact printed values, and the illustrative revenue eases between totals. The
 * calculation itself stays inline in the page markup.
 *
 * The opportunity calculator grid (#mxCalc) counts its three figures up the same
 * way. That used to run from an inline `onanimationstart` attribute, which
 * mutated the DOM before hydration and broke SSR matching; it now runs here,
 * after mount.
 */
export function installTaxMentorshipAnim(): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cancelled = false;
  const frames: number[] = [];
  const timers: number[] = [];
  const observers: IntersectionObserver[] = [];

  const money = (value: number) => "$" + Math.round(value).toLocaleString("en-US");

  const countUpFigures = (
    figures: HTMLElement[],
    finals: string[],
    values: number[],
    duration: number,
  ) => {
    figures.forEach((el, index) => {
      const final = finals[index] ?? "";
      if (reduce) {
        el.textContent = final;
        return;
      }
      const target = values[index] ?? 0;
      const start = performance.now() + index * 120;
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

  const readFigures = (root: Element, selector: string) => {
    const figures = Array.from(root.querySelectorAll<HTMLElement>(selector));
    const finals = figures.map((el) => el.textContent ?? "");
    const values = finals.map((text) => Number(text.replace(/[^0-9.]/g, "")) || 0);
    return { figures, finals, values };
  };

  const section = Array.from(document.querySelectorAll<HTMLElement>("section.m6")).find((el) =>
    (el.textContent ?? "").includes("SEE THE BUSINESS OPPORTUNITY"),
  );

  if (section) {
    const { figures, finals, values } = readFigures(section, ".m6grid .m6card b");

    if (reduce || !("IntersectionObserver" in window)) {
      section.classList.add("m6-anim-in", "m6-anim-done");
      figures.forEach((el, index) => {
        el.textContent = finals[index] ?? "";
      });
    } else {
      const observer = new IntersectionObserver(
        (entries, source) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            source.unobserve(entry.target);
            section.classList.add("m6-anim-in");
            countUpFigures(figures, finals, values, 1100);
            timers.push(window.setTimeout(() => section.classList.add("m6-anim-done"), 1000));
          });
        },
        { threshold: 0, rootMargin: "0px 0px -18% 0px" },
      );
      observer.observe(section);
      observers.push(observer);
    }
  }

  // Opportunity calculator grid: same three figures, counted up once in view.
  const mxGrid = document.querySelector<HTMLElement>("#mxCalc .mxGrid");
  if (mxGrid) {
    const { figures, finals, values } = readFigures(mxGrid, "b");
    if (figures.length) {
      if (reduce || !("IntersectionObserver" in window)) {
        figures.forEach((el, index) => {
          el.textContent = finals[index] ?? "";
        });
      } else {
        const observer = new IntersectionObserver(
          (entries, source) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              source.unobserve(entry.target);
              countUpFigures(figures, finals, values, 750);
            });
          },
          { threshold: 0, rootMargin: "0px 0px -18% 0px" },
        );
        observer.observe(mxGrid);
        observers.push(observer);
      }
    }
  }

  // The illustrative total keeps its inline calculation; this only eases the shown value.
  const revenue = document.querySelector<HTMLElement>("#m6rev");
  const countInput = document.querySelector<HTMLInputElement>("#m6n");
  const feeInput = document.querySelector<HTMLInputElement>("#m6fee");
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
    observers.forEach((observer) => observer.disconnect());
    frames.forEach((frame) => cancelAnimationFrame(frame));
    timers.forEach((timer) => window.clearTimeout(timer));
    cancelAnimationFrame(revenueFrame);
    countInput?.removeEventListener("input", easeRevenue);
    feeInput?.removeEventListener("input", easeRevenue);
  };
}
