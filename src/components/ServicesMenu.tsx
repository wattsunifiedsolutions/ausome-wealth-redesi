import { useEffect, useRef, useState } from "react";

/** Services menu links: [route, label, page key used for aria-current]. */
const serviceItems: Array<[string, string, string]> = [
  ["services", "Services", "services"],
  ["tax-preparation", "Tax Preparation", "tax-services"],
  ["credit-repair", "Credit Repair", "credit-repair"],
  ["diy-credit-repair", "Guided Credit Repair", "diy-credit-repair"],
];

/**
 * Pages that light up the Services tab itself. Tax Mentorship owns a separate
 * top-level tab and is not part of this dropdown, so it never activates Services.
 */
const servicesTabKeys = new Set(["services", "tax-services", "credit-repair", "diy-credit-repair"]);

/**
 * Grace period before a hover-opened menu closes. The panel is offset below the
 * trigger, so the pointer briefly leaves the <details> box while travelling to
 * the menu; this delay (plus the invisible CSS hover bridge) keeps it open.
 */
const CLOSE_DELAY = 260;

/**
 * Premium Services disclosure for the shared site navigation.
 * `wide` renders the desktop hover/focus dropdown, `small` the mobile accordion.
 * Native <details>/<summary> keeps it usable before hydration.
 */
export function ServicesMenu({ name, variant }: { name: string; variant: "wide" | "small" }) {
  const [open, setOpen] = useState(false);
  const canHover = useRef(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setOpen(false);
    }, CLOSE_DELAY);
  };

  // Clear a pending close timer if the menu unmounts mid-hover.
  useEffect(() => cancelClose, []);

  const hoverable = () => variant === "wide" && canHover.current;

  const active = servicesTabKeys.has(name);

  return (
    <details
      className={"dr-services" + (variant === "small" ? " dr-services-mobile" : "")}
      open={open}
      onToggle={(event) => {
        const isOpen = (event.currentTarget as HTMLDetailsElement).open;
        if (isOpen) cancelClose();
        setOpen(isOpen);
      }}
      onMouseEnter={() => {
        if (!hoverable()) return;
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!hoverable()) return;
        scheduleClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        cancelClose();
        setOpen(false);
        (event.currentTarget.querySelector("summary") as HTMLElement | null)?.focus();
      }}
    >
      <summary
        aria-expanded={open}
        aria-haspopup="true"
        className={active ? "dr-active" : undefined}
      >
        Services
      </summary>
      <nav
        className="dr-panel dr-services-panel"
        aria-label="Services"
        onMouseEnter={() => {
          if (hoverable()) cancelClose();
        }}
        onMouseLeave={() => {
          if (hoverable()) scheduleClose();
        }}
        onFocus={cancelClose}
      >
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
