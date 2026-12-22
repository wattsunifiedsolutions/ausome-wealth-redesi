import { useEffect, useRef, type ReactNode } from "react";
import { ServicesMenu } from "./ServicesMenu";

export function DraHeader({ name }: { name: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      ref.current?.querySelectorAll("details[open]").forEach((d) => {
        if (!d.contains(e.target as Node)) d.removeAttribute("open");
      });
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);

  const link = (path: string, label: string, key = path, cls = "") => (
    <a className={cls} href={"/" + path} aria-current={name === key ? "page" : undefined}>
      {label}
    </a>
  );

  const links = (services: ReactNode) => (
    <>
      {link("", "Home", "index")}
      {services}
      {link("tax-mentorship", "Mentorship")}
      {link("promotions", "Promotions")}
      {link("resources", "Resources")}
      {link("about", "About")}
      {link("contact", "Contact")}
      {link("book-a-consultation", "Book a Consultation", "book-a-consultation", "dr-book")}
    </>
  );

  return (
    <header
      id="dr-top"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        const menu = (e.target as Element).closest("details[open]");
        if (menu) {
          menu.removeAttribute("open");
          menu.querySelector("summary")?.focus();
        }
      }}
    >
      <div className="dr-row">
        <a href="/" className="dr-logo">
          <img src="/assets/dra-nav-logo.webp" alt="DRA Tax & Financial Solutions home" />
        </a>
        {name === "tax-mentorship-enroll" ? (
          <nav className="dr-funnel-nav" aria-label="Mentorship navigation">
            <a href="/tax-mentorship" className="dr-funnel-back">
              Back to Mentorship
            </a>
          </nav>
        ) : (
          <>
            <nav className="dr-wide" aria-label="Main navigation">
              {links(<ServicesMenu name={name} variant="wide" />)}
            </nav>
            <details className="dr-small">
              <summary aria-label="Navigation menu">☰</summary>
              <nav className="dr-panel" aria-label="Mobile navigation">
                {links(<ServicesMenu name={name} variant="small" />)}
              </nav>
            </details>
          </>
        )}
      </div>
    </header>
  );
}
