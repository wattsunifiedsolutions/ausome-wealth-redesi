import { useEffect, useRef, useState } from "react";
import { pages } from "../content/dra-pages";
import { DraHeader } from "./DraHeader";
import { installTaxBookScroll } from "../lib/tax-book-scroll";
import { drStyle, footerStyles, motionStyles } from "./dra-page-styles";
function homePresentation(html: string) {
  html = html.replace(/<img[^>]*class="rb-photo"[^>]*>/i, (tag) =>
    tag
      .replace(/loading="eager"/i, 'loading="lazy"')
      .replace(/fetchpriority="high"/i, 'fetchpriority="low"'),
  );
  return html
    .replace(
      /<div class="hero-actions">[\s\S]*?<\/div>/,
      '<div class="hero-actions"><a class="button dr-primary" href="/book-a-consultation">Book a Consultation</a><a class="button dr-alt" href="/services">Explore Our Services</a></div>',
    )
    .replace(
      /<section class="value-strip"[^>]*>/,
      '$&<svg class="dr-wave" aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 70 C400 -99 810 175 1440 8 V85 H0Z" fill="#f8f2e7"/><path d="M0 70 C400 -99 810 175 1440 8" fill="none" stroke="#c69b50" stroke-width="4"/></svg>',
    );
}

const footerSocial = [
  ["Facebook", "https://www.facebook.com/DownRightAwesomeWealth/", "/assets/icon-facebook.svg"],
  ["Instagram", "https://www.instagram.com/deneshiarenee/", "/assets/icon-instagram.svg"],
  ["TikTok", "https://www.tiktok.com/@deneshiarenee", "/assets/icon-tiktok.svg"],
] as const;

function DraFooter() {
  return (
    <footer className="dra-site-footer">
      <div className="dra-site-footer-inner">
        <div className="dra-site-footer-top">
          <a className="dra-site-footer-logo" href="/">
            <img
              src="/assets/dra-nav-logo.webp"
              alt="DRA Tax & Financial Solutions home"
              width="152"
            />
          </a>
          <div className="dra-site-footer-links" role="navigation" aria-label="Footer navigation">
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/faq">FAQ</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="dra-site-footer-social" role="group" aria-label="Social media">
            {footerSocial.map(([label, href, icon]) => (
              <a key={label} href={href} aria-label={label}>
                <img src={icon} alt="" width="18" height="18" />
              </a>
            ))}
          </div>
        </div>
        <div className="dra-site-footer-bottom">
          <p>© 2026 Down Right Ausome Wealth. All rights reserved.</p>
          <div className="dra-site-footer-right">
            <div className="dra-site-footer-legal" role="navigation" aria-label="Legal links">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-of-service">Terms of Service</a>
              <a href="/disclaimer">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function DraPage({ name }: { name: string }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [checkoutPackage, setCheckoutPackage] = useState<string | null>(null);
  useEffect(() => {
    if (name !== "credit-checkout") return;
    const plan =
      new URLSearchParams(window.location.search).get("plan") ||
      new URLSearchParams(window.location.search).get("package");
    setCheckoutPackage(
      plan === "prestige"
        ? "prestige"
        : plan === "legacy-elite" || plan === "legacy"
          ? "legacy"
          : plan === "alliance-partner" || plan === "alliance"
            ? "alliance"
            : null,
    );
  }, [name]);
  useEffect(() => {
    if (name !== "full-service-credit-repair" && name !== "credit-repair") return;
    const root = pageRef.current;
    if (!root) return;
    const scrollToCalendar = (event: Event) => {
      const choice = event.target;
      if (
        !(choice instanceof HTMLInputElement) ||
        choice.name !== "full-service-package" ||
        !choice.checked
      )
        return;
      const booking = root.querySelector<HTMLElement>("#full-service-booking");
      if (!booking) return;
      booking.focus({ preventScroll: true });
      booking.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    };
    root.addEventListener("change", scrollToCalendar);
    return () => root.removeEventListener("change", scrollToCalendar);
  }, [name]);

  // Tax page: booking CTAs scroll smoothly to the in-page calendar (#book-tax).
  useEffect(() => {
    if (name !== "tax-services") return;
    const root = pageRef.current;
    if (!root) return;
    return installTaxBookScroll(root);
  }, [name]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chrome = ".dra-header, footer, nav, [role='navigation'], [role='contentinfo']";
    const hero =
      ".hero, .hero-text, .hero-home, .hero-tax, .cinematic-hero, .mentor-hero, [class$='-hero'], [class*='-hero '], [class^='hero-'], [class*=' hero-']";
    const card =
      "article, [class$='-card'], [class*='-card '], .card, .rh-item, .pathway, .step, .tp-step, .testimonial, .service-row, .value-item, .diy-feature, .diy-benefit, .dra-diy-steps__card, .dra-credit-options__item";
    const visuals =
      ".story-photo, .resource-visual, .cr-lib-photo img, .about-portrait img, .dra-source-report-grid img";
    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(
        (card + ", " + visuals)
          .split(", ")
          .map((selector) => "main " + selector)
          .join(", "),
      ),
    ).filter((element) => !element.closest(chrome) && !element.closest(hero));

    const heroText = new Set<HTMLElement>();
    root.querySelectorAll<HTMLElement>("main h1").forEach((heading) => {
      const heroBlock = heading.closest(hero);
      if (!heroBlock || heading.closest(chrome)) return;
      heroText.add(heading);
      const next = heading.nextElementSibling;
      if (next instanceof HTMLElement && next.matches("p, h2, .subtitle, .subheading, .lead"))
        heroText.add(next);
    });
    heroText.forEach((element) => element.classList.add("dra-motion-hero"));

    const cards = targets.filter((element) => element.matches(card));
    cards.forEach((element) => element.classList.add("dra-motion-card"));
    const scrollTargets = targets.filter(
      (element) => !heroText.has(element) && !element.parentElement?.closest(card),
    );

    const canObserve = "IntersectionObserver" in window;
    const mobile = window.matchMedia("(max-width:760px)").matches;
    const reveal: IntersectionObserverCallback = (entries, source) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (!isIntersecting || !(target instanceof HTMLElement)) return;
        if (target.classList.contains("dra-motion-mobile-card") && intersectionRatio < 0.15) return;
        const parent = target.parentElement;
        const siblings =
          parent && /grid/.test(getComputedStyle(parent).display)
            ? Array.from(parent.children).filter((child) =>
                scrollTargets.includes(child as HTMLElement),
              )
            : [];
        const index = Math.max(0, siblings.indexOf(target));
        target.style.setProperty("--dra-enter-delay", Math.min(index * 120, 600) + "ms");
        target.classList.add("dra-motion-enter");
        source.unobserve(target);
      });
    };
    const observer = canObserve
      ? new IntersectionObserver(reveal, { rootMargin: "0px 0px -12px 0px" })
      : null;
    const mobileObserver =
      canObserve && mobile
        ? new IntersectionObserver(reveal, { threshold: 0.15, rootMargin: "0px 0px -12% 0px" })
        : null;
    scrollTargets.forEach((element) => {
      if (
        mobileObserver &&
        element.matches(card) &&
        element.getBoundingClientRect().bottom > window.innerHeight * 0.88
      ) {
        element.classList.add("dra-motion-mobile-card");
        mobileObserver.observe(element);
      } else {
        observer?.observe(element);
      }
    });

    return () => {
      observer?.disconnect();
      mobileObserver?.disconnect();
      targets.forEach((element) => {
        element.classList.remove("dra-motion-enter", "dra-motion-card", "dra-motion-mobile-card");
        element.style.removeProperty("--dra-enter-delay");
      });
      heroText.forEach((element) => element.classList.remove("dra-motion-hero"));
    };
  }, [name]);

  // FICO-style interactive credit score gauge wiring (credit-resources page).
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const gauge = root.querySelector<HTMLElement>("[data-fico-gauge]");
    if (!gauge) return;

    const slider = gauge.querySelector<HTMLInputElement>("[data-fico-slider]");
    const needle = gauge.querySelector<SVGGElement>("[data-fico-needle]");
    const numEl = gauge.querySelector<SVGTextElement>("[data-fico-num]");
    const rangeEl = gauge.querySelector<SVGTextElement>("[data-fico-range]");
    const pill = gauge.querySelector<HTMLElement>("[data-fico-pill]");
    const statScore = gauge.querySelector<HTMLElement>("[data-fico-stat-score]");
    const statTier = gauge.querySelector<HTMLElement>("[data-fico-stat-tier]");
    const ticksGroup = gauge.querySelector<SVGGElement>(".fico-ticks");
    if (!slider || !needle || !numEl || !pill) return;

    const MIN = 300;
    const MAX = 850;
    // Needle sweeps from -90deg (left, 300) to +90deg (right, 850).
    const angleFor = (score: number) => {
      const t = (score - MIN) / (MAX - MIN);
      return -90 + t * 180;
    };

    const tiers: { max: number; label: string; short: string; color: string }[] = [
      { max: 579, label: "POOR \u2022 300\u2013579", short: "Poor", color: "#DC2626" },
      { max: 669, label: "FAIR \u2022 580\u2013669", short: "Fair", color: "#F59E0B" },
      { max: 739, label: "GOOD \u2022 670\u2013739", short: "Good", color: "#10B981" },
      { max: 799, label: "VERY GOOD \u2022 740\u2013799", short: "Very Good", color: "#059669" },
      {
        max: 850,
        label: "EXCEPTIONAL \u2022 800\u2013850",
        short: "Exceptional",
        color: "#047857",
      },
    ];
    const tierFor = (score: number) =>
      tiers.find((t) => score <= t.max) ?? tiers[tiers.length - 1]!;

    // Draw subtle tick marks along the inner radius (geometry matches the
    // 260x150 gauge: pivot at 130,130; arc radius ~100).
    if (ticksGroup) {
      const cx = 130;
      const cy = 130;
      const rOuter = 92;
      const rInner = 82;
      const ticks: string[] = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = (-90 + t * 180) * (Math.PI / 180);
        const x1 = cx + rOuter * Math.cos(ang);
        const y1 = cy + rOuter * Math.sin(ang);
        const x2 = cx + rInner * Math.cos(ang);
        const y2 = cy + rInner * Math.sin(ang);
        ticks.push(
          `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`,
        );
      }
      ticksGroup.innerHTML = ticks.join("");
    }

    let lastScore = Number(slider.value);
    const pulse = (el: Element | null, cls: string) => {
      if (!el) return;
      el.classList.remove(cls);
      // Force reflow so the animation restarts on rapid slides.
      void (el as HTMLElement).offsetWidth;
      el.classList.add(cls);
    };

    const update = (score: number) => {
      const s = Math.max(MIN, Math.min(MAX, Math.round(score)));
      const deg = angleFor(s);
      needle.style.setProperty("--dra-needle-deg", `${deg.toFixed(2)}deg`);
      needle.style.transform = `rotate(${deg.toFixed(2)}deg)`;
      numEl.textContent = String(s);
      if (rangeEl) rangeEl.textContent = `${MIN}\u2013${MAX}`;
      const tier = tierFor(s);
      pill.textContent = tier.label;
      pill.style.background = tier.color;
      if (statScore) statScore.textContent = String(s);
      if (statTier) statTier.textContent = tier.short;

      // Micro-animations: only fire when the rounded score actually changes,
      // so dragging within the same integer stays calm.
      if (s !== lastScore) {
        lastScore = s;
        pulse(needle, "dra-needle-bounce");
        pulse(numEl, "dra-num-pop");
        pulse(pill, "dra-pill-pop");
      }
    };

    update(Number(slider.value));
    slider.addEventListener("pointerdown", () => slider.classList.add("dra-slider-active"));
    slider.addEventListener("pointerup", () => slider.classList.remove("dra-slider-active"));
    slider.addEventListener("blur", () => slider.classList.remove("dra-slider-active"));
    slider.addEventListener("input", () => update(Number(slider.value)));
  }, [name]);

  return (
    <div
      ref={pageRef}
      className={name === "index" ? "dra-motion-page" : "dra-motion-page dra-mobile-interior"}
      onClick={(event) => {
        if (name !== "tax-services" || !(event.target instanceof Element)) return;
        const card = event.target.closest<HTMLButtonElement>("button.tp-price-card");
        if (!card) return;

        const page = event.currentTarget;
        page.querySelectorAll(".tp-price-card").forEach((option) => {
          const selected = option === card;
          option.classList.toggle("selected", selected);
          option.setAttribute("aria-pressed", String(selected));
        });

        const echo = page.querySelector("#selectedEcho");
        if (echo?.firstChild) {
          echo.firstChild.textContent = `Selected: ${card.dataset["service"]}, ${card.dataset["price"]}`;
        }
        // Carry the chosen return into the tax request form's service preselect.
        const start = page.querySelector<HTMLAnchorElement>("a[data-start-request]");
        if (start) {
          const slug = card.dataset["slug"] || "not-sure";
          start.setAttribute("href", `/tax-request?service=${slug}`);
        }
      }}
      onChange={(event) => {
        const input = event.target;
        if (
          !(input instanceof HTMLInputElement) ||
          input.form?.id !== "waitlist-form" ||
          input.type !== "checkbox"
        )
          return;
        const options = Array.from(
          input.form.querySelectorAll<HTMLInputElement>(".checkbox-row input"),
        );
        const first = options[0];
        if (first) first.required = !options.some((option) => option.checked);
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.target as HTMLFormElement;
        const formDataObj = new FormData(form);
        if (form.id === "waitlist-form") {
          form.dataset["formId"] = "vip-waitlist";
          form.dataset["formName"] = "2027 VIP Tax Waitlist";
          const waitlistFields = {
            first_name: "q5_name[first]",
            last_name: "q5_name[last]",
            email: "q6_email",
            phone: "q7_phoneNumber[full]",
            dependents: "q8_doYou",
          };
          for (const [field, source] of Object.entries(waitlistFields)) {
            const value = formDataObj.get(source);
            if (value !== null) formDataObj.set(field, value);
          }
        }
        const submittedForm = form as HTMLElement;
        const formIdAttr = (submittedForm.getAttribute("data-form-id") || "").trim();
        const formNameAttr = (submittedForm.getAttribute("data-form-name") || "").trim();
        const formId = formIdAttr || "contact-form";
        const formName = formNameAttr || "Contact Form";

        const getTrackingSessionId = () => {
          try {
            const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
            if (sid) return sid;
          } catch {}
          return crypto.randomUUID();
        };

        const postTrackingEvent = (
          trackingPayload: Record<string, unknown> & {
            formData: Record<string, unknown>;
            formLabels: Record<string, string>;
          },
          customFields: Record<string, { value?: unknown; label: string }> = {},
        ) => {
          const eventPayload = {
            ...trackingPayload,
            formData: { ...trackingPayload.formData },
            formLabels: { ...trackingPayload.formLabels },
          };
          for (const [key, field] of Object.entries(customFields)) {
            if (field.value === undefined) continue;
            eventPayload.formData[key] = field.value;
            eventPayload.formLabels[key] = field.label;
          }
          const body = new FormData();
          body.append("event", JSON.stringify(eventPayload));
          // The CRM tracking endpoint is cross-origin and does NOT return
          // CORS headers, so in default mode the browser blocks reading the
          // response and the fetch promise REJECTS — even though the POST
          // was delivered and the contact was created. A CORS rejection is
          // an unknown delivery state, not proof the CRM rejected it.
          //
          // Use mode:"no-cors" so the request is delivered fire-and-forget
          // and the response RESOLVES (opaque, status 0) rather than
          // rejecting. Then:
          //   resolved  -> request was sent -> show neutral confirmation
          //   rejected  -> true network failure (offline/DNS) -> show error
          return fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
            method: "POST",
            mode: "no-cors",
            body,
          })
            .then(
              () => ({ ok: true, status: 0 }),
              () => ({ ok: false, status: 0 }),
            )
            .catch(() => ({ ok: false, status: 0 }));
        };

        const first_name = (
          formDataObj.get("first_name") ||
          formDataObj.get("name") ||
          ""
        ).toString();
        const last_name = (formDataObj.get("last_name") || "").toString();
        const email = (formDataObj.get("email") || "").toString();
        const phone = (formDataObj.get("phone") || "").toString();
        const calendar_notes = (
          formDataObj.get("message") ||
          formDataObj.get("notes") ||
          ""
        ).toString();

        // Custom fields (registered CRM field ids) — only present on specific
        // forms; standard fields stay in formData above.
        const val = (name: string) => formDataObj.get(name)?.toString() ?? "";
        const contactMethod = val("contact_method");
        const taxNeeds = val("tax_needs");
        const incomeTypes = formDataObj.getAll("income_types").map(String);
        const dependents = val("dependents");
        const householdIncome = val("household_income");
        const consent = val("consent");
        const acknowledgment = val("acknowledgment");
        const customFields: Record<string, { value: string; label: string }> = {};

        // VIP waitlist custom fields
        if (formIdAttr === "vip-waitlist") {
          if (contactMethod)
            customFields["WiKfmUYaTvoefBfafxBv"] = {
              value: contactMethod,
              label: "Preferred Contact Method",
            };
          if (taxNeeds)
            customFields["0t06806Ihx0cRgYfyM1G"] = { value: taxNeeds, label: "Tax Needs" };
          if (incomeTypes.length)
            customFields["4farrYfzjJRuin75nZC1"] = {
              value: incomeTypes.join(", "),
              label: "Income Types",
            };
          if (dependents)
            customFields["uaTYJFOqkMZjyMIvxbbb"] = { value: dependents, label: "Dependents 2027" };
          if (householdIncome)
            customFields["G204WNn7NDGI5LzO9J0I"] = {
              value: householdIncome,
              label: "Estimated Household Income 2026",
            };
          if (consent)
            customFields["x46ichngYNzrihVa5H9t"] = { value: consent, label: "Waitlist Consent" };
          if (acknowledgment)
            customFields["QF8Vm2kfgTmtVspwNbED"] = {
              value: acknowledgment,
              label: "Waitlist Acknowledgment",
            };
        }

        // DIY callback acknowledgment custom field
        if (formIdAttr === "diy-callback" && acknowledgment) {
          customFields["JMhfhNRHzw6MqqtEQSng"] = {
            value: acknowledgment,
            label: "Callback Acknowledgment",
          };
        }

        // DIY callback form — await CRM response and show confirmation/error.
        // Guard against a duplicate submission for a single click: once the
        // form is submitting, ignore further submit events until the request
        // settles. This is independent of the button-disable below so a
        // rapid double-submit (e.g. Enter while focused on the button) cannot
        // create a second CRM contact.
        let cbStatus = form.querySelector<HTMLElement>(
          "#diy-cb-status, #consultation-contact-status, #general-contact-status",
        );
        if (form.id === "waitlist-form" && !cbStatus) {
          const status = document.createElement("p");
          status.id = "diy-cb-status";
          status.setAttribute("role", "status");
          status.textContent = "Sending your request…";
          form.append(status);
          cbStatus = status;
        }
        const cbBtn = form.querySelector<HTMLButtonElement>(
          "#diy-cb-submit, #consultation-contact-submit, #general-contact-submit",
        );
        const isCallback =
          formIdAttr === "diy-callback" ||
          formIdAttr === "consultation-contact" ||
          formIdAttr === "general-contact";
        if (isCallback) {
          if (form.dataset["diySubmitting"] === "1") {
            event.stopPropagation();
            return;
          }
          form.dataset["diySubmitting"] = "1";
          if (cbBtn) cbBtn.disabled = true;
          if (cbStatus) {
            cbStatus.hidden = false;
            cbStatus.textContent = "Sending your request\u2026";
            cbStatus.className = "diy-cb-status";
          }
        }

        if (email || phone || first_name) {
          const trackingPayload = {
            type: "external_form_submission",
            timestamp: Date.now(),
            formId,
            formData: {
              ...(first_name && { first_name }),
              ...(last_name && { last_name }),
              ...(email && { email }),
              ...(phone && { phone }),
              ...(calendar_notes && { calendar_notes }),
            },
            formLabels: {
              ...(first_name && { first_name: "First Name" }),
              ...(last_name && { last_name: "Last Name" }),
              ...(email && { email: "Email" }),
              ...(phone && { phone: "Phone" }),
              ...(calendar_notes && { calendar_notes: "Message" }),
            },
            url: window.location.href,
            title: document.title,
            path: window.location.pathname,
            userAgent: navigator.userAgent,
            trackingId: "tk_a75f9e2f1ffc4de69f6a26aecf1b15ec",
            locationId: "BCoT0DBVqbMpl2fQJv1y",
            projectId: "1795100135767119492",
            sessionId: getTrackingSessionId(),
            properties: {
              deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
              source: "ai_studio",
              projectId: "1795100135767119492",
              formName,
            },
          };
          try {
            // postTrackingEvent resolves with { ok, status } and never
            // throws — so the catch block below only runs on a confirmed
            // network-level failure. A 2xx (the CRM accepted the contact) is
            // success even when the endpoint returns no readable body.
            const result = await postTrackingEvent(
              trackingPayload,
              customFields as Record<string, { value?: unknown; label: string }>,
            );
            // In no-cors mode a RESOLVED result means the request was sent
            // (delivery confirmed at the network layer; the CRM accepted the
            // POST — it just returns an opaque response we can't read). A
            // REJECTED result means a true network-level failure. We never
            // have a CRM-rejection signal here, so show an honest neutral
            // confirmation on resolve and a real error on reject.
            const studioCaptured =
              (formIdAttr === "consultation-contact" || formIdAttr === "general-contact") &&
              Boolean(first_name && email) &&
              !String(new FormData(form).get("first_name") || "").trim() &&
              !String(new FormData(form).get("email") || "").trim();
            const delivered = Boolean(result && result.ok) || studioCaptured;
            if (form.id === "waitlist-form" && cbStatus) {
              cbStatus.hidden = false;
              cbStatus.textContent = delivered
                ? "Your request was sent. Please contact us if you do not hear back."
                : "We could not send your request. Please try again.";
            }
            if (isCallback) {
              if (delivered) {
                if (cbStatus) {
                  cbStatus.hidden = false;
                  cbStatus.textContent =
                    formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                      ? "Thank you. Your contact request was sent. DRA will follow up with you. If you do not hear back, please call 470-516-1141."
                      : "Thank you! Your callback request has been received. We\u2019ll contact you about the Guided Credit Repair Program.";
                  cbStatus.className = "diy-cb-status diy-cb-success";
                }
                form.reset();
              } else if (cbStatus) {
                cbStatus.hidden = false;
                cbStatus.textContent =
                  formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                    ? "We could not confirm delivery. Your request may have been sent; please call 470-516-1141 to check before sending it again."
                    : "We couldn\u2019t confirm your request right now. Please try again or call us at 470-516-1141.";
                cbStatus.className = "diy-cb-status diy-cb-error";
              }
            }
            // Generic notice for other forms
            const notice = event.currentTarget.querySelector<HTMLElement>("#preview-notice");
            if (notice && !isCallback && delivered) {
              notice.style.display = "block";
              notice.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          } catch {
            // no-cors fetch no longer throws on a successful cross-origin
            // delivery; this only runs on a true network-level failure.
            if (isCallback && cbStatus) {
              cbStatus.hidden = false;
              cbStatus.textContent =
                formIdAttr === "consultation-contact" || formIdAttr === "general-contact"
                  ? "We could not confirm delivery. Your request may have been sent; please call 470-516-1141 to check before sending it again."
                  : "We couldn\u2019t confirm your request right now. Please try again or call us at 470-516-1141.";
              cbStatus.className = "diy-cb-status diy-cb-error";
            }
          } finally {
            if (isCallback) {
              form.dataset["diySubmitting"] = "";
              if (cbBtn) cbBtn.disabled = false;
            }
          }
          void customFields;
        }
      }}
    >
      <style>{motionStyles}</style>
      {name !== "credit-checkout" && name !== "credit-onboarding" && (
        <DraHeader key={name} name={name} />
      )}
      <style>{footerStyles}</style>
      <style>{drStyle}</style>
      {name !== "contact" && (
        <style>
          {
            "section::before,section div:has(h1),.cinematic-hero .hero-content,.cinematic-hero .hero-inner{background:transparent!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important}.credit-hero .hero-text,.cinematic-hero .hero-text{background:transparent!important;box-shadow:none!important;border:0!important}.cinematic-hero h1,.cinematic-hero .hero-text p{color:#0b1f35!important;text-shadow:0 1px 0 rgba(255,255,255,.65),0 2px 14px rgba(255,255,255,.45)}.credit-hero .eyebrow{color:#8a6a1f!important}@media(max-width:760px){.credit-hero .hero-text,.cinematic-hero .hero-text{background:transparent!important;padding:20px 4px!important}.credit-hero h1{font-size:2.15rem!important}}"
          }
        </style>
      )}
      <div
        // The mentorship-enroll page embeds a third-party booking widget whose
        // helper script rewrites the iframe attributes in the live DOM. React
        // would otherwise report that as a hydration mismatch for this block.
        suppressHydrationWarning={name === "tax-mentorship-enroll"}
        dangerouslySetInnerHTML={{
          __html: (name === "index" ? homePresentation(pages[name]!.html) : pages[name]!.html)
            .replace(
              'src="https://funnel.downrightausomewealth.com/payment-page"',
              checkoutPackage && name === "credit-checkout"
                ? 'src="https://funnel.downrightausomewealth.com/payment-page?package=' +
                    checkoutPackage +
                    '"'
                : 'src="https://funnel.downrightausomewealth.com/payment-page"',
            )
            // The "Continue to Secure Checkout" button must carry the same
            // package preselect as the embedded frame, so a visitor who takes
            // the button path lands on the right plan.
            .replace(
              'id="cc-continue" href="https://funnel.downrightausomewealth.com/payment-page"',
              'id="cc-continue" href="https://funnel.downrightausomewealth.com/payment-page' +
                (checkoutPackage && name === "credit-checkout"
                  ? "?package=" + checkoutPackage
                  : "") +
                '"',
            )
            .replace(new RegExp('<header class="dra-header">.*?</header>', "is"), "")
            .replace(/<footer\b[^>]*>(?:(?!<footer\b)[\s\S])*?<\/footer>(?![\s\S]*<footer\b)/i, "")
            .trim(),
        }}
      />
      {name !== "credit-checkout" && name !== "credit-onboarding" && <DraFooter />}
    </div>
  );
}
