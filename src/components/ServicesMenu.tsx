import { useEffect, useRef, useState } from "react";

/** Services menu links: [route, label, page key used for aria-current]. */
const serviceItems: Array<[string, string, string]> = [
  ["services", "Services", "services"],
  ["tax-preparation", "Tax Preparation", "tax-services"],
  ["credit-repair", "Credit Repair", "credit-repair"],
  ["diy-credit-repair", "DIY Credit Repair", "diy-credit-repair"],
  ["tax-mentorship", "Tax Mentorship", "tax-mentorship"],
];

/**
 * Premium Services disclosure for the shared site navigation.
 * `wide` renders the desktop hover/focus dropdown, `small` the mobile accordion.
 * Native <details>/<summary> keeps it usable before hydration.
 */
export function ServicesMenu({ name, variant }: { name: string; variant: "wide" | "small" }) {
  const [open, setOpen] = useState(false);
  const canHover = useRef(false);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const active = serviceItems.some(([, , key]) => key === name);

  return (
    <details
      className={"dr-services" + (variant === "small" ? " dr-services-mobile" : "")}
      open={open}
      onToggle={(event) => setOpen((event.currentTarget as HTMLDetailsElement).open)}
      onMouseEnter={() => {
        if (variant === "wide" && canHover.current) setOpen(true);
      }}
      onMouseLeave={() => {
        if (variant === "wide" && canHover.current) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        (event.currentTarget.querySelector("summary") as HTMLElement | null)?.focus();
      }}
    >
      <summary
        aria-expanded={open}
        aria-haspopup="true"
        className={active ? "selected" : undefined}
      >
        Services
      </summary>
      <nav className="dr-panel dr-services-panel" aria-label="Services">
        {serviceItems.map(([path, label, key]) => (
          <a
            key={path}
            href={"/" + path}
            aria-current={name === key ? "page" : undefined}
            className={name === key ? "selected" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
