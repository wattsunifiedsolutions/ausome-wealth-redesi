/**
 * Tax Mentorship Enroll page: load the booking widget's resize helper and
 * wire the hero CTA to the embedded calendar.
 *
 * The scheduler iframe is server-rendered inside the page markup, but a
 * `<script>` injected through `dangerouslySetInnerHTML` never executes in
 * React. The widget's own helper (`form_embed.js`) is therefore appended to
 * the document after mount so the calendar can auto-size itself.
 *
 * The helper rewrites the iframe's attributes (height, scrolling, style) as
 * soon as it runs, so it is deliberately loaded *after* React has finished
 * hydrating this page — loading it during hydration makes React report an
 * innerHTML mismatch for the block that owns the iframe. The iframe already
 * has a real minimum height in CSS, so the calendar is visible throughout.
 *
 * The widget measures its content by parking the iframe off-screen
 * (`opacity:0; visibility:hidden; position:absolute; left:-9999px`) and only
 * reveals it once the postMessage handshake completes. If that handshake
 * stalls — slow network, blocked script, or a reload mid-measure — the card is
 * left as an empty white panel. `revealFrame` is a safety net that puts the
 * frame back in view (the iframe's own document loads independently of the
 * helper, so the calendar is there to show).
 */
const EMBED_SRC = "https://link.msgsndr.com/js/form_embed.js";
const LOAD_DELAY_MS = 1200;
const FRAME_ID = "Eo6P4A5bLSnnPldXZ38e";
const REVEAL_CHECKS_MS = [1600, 3000, 5000, 8000];

/** Hero CTA that jumps to the scheduler section. */
const HERO_ANCHOR = 'a[href="#schedule"]';
/** Breathing room between the sticky header and the calendar card. */
const HEADER_GAP_PX = 16;

function revealFrame() {
  const frame = document.getElementById(FRAME_ID);
  if (!(frame instanceof HTMLIFrameElement)) return;
  const style = frame.style;
  const hidden =
    style.visibility === "hidden" ||
    style.opacity === "0" ||
    style.position === "absolute" ||
    style.display === "none";
  const collapsed = !style.height || parseFloat(style.height) < 200;
  if (!hidden && !collapsed) return;
  style.visibility = "visible";
  style.opacity = "1";
  style.position = "relative";
  style.left = "auto";
  style.top = "auto";
  style.pointerEvents = "auto";
  style.display = "block";
  if (collapsed) style.height = "700px";
}

/**
 * The scheduler section opens with its eyebrow, heading, trust strip and the
 * three "what happens next" steps, so anchoring to the section top leaves the
 * calendar itself below the fold (completely off-screen on a phone). Scroll to
 * the calendar card instead, offset by the measured sticky-header height so
 * the dates are visible the moment the CTA is used.
 *
 * The URL hash is deliberately left alone: `history.replaceState` with a new
 * fragment makes Chromium cancel the running smooth scroll and snap to the
 * section anchor, which is exactly the position this handler avoids.
 */
function scrollToCalendar(event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest(HERO_ANCHOR);
  if (!(anchor instanceof HTMLAnchorElement)) return;
  const panel =
    document.querySelector<HTMLElement>(".tme2-cal-panel") ?? document.getElementById("schedule");
  if (!panel) return;

  event.preventDefault();
  const header = document.querySelector<HTMLElement>("header");
  const offset = (header?.getBoundingClientRect().height ?? 0) + HEADER_GAP_PX;
  const top = Math.max(0, panel.getBoundingClientRect().top + window.scrollY - offset);
  window.scrollTo({
    top,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}

export function installMentorshipEnrollEmbed(): () => void {
  const timers: number[] = [];
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);

  if (!existing) {
    timers.push(
      window.setTimeout(() => {
        if (document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`)) return;
        const script = document.createElement("script");
        script.src = EMBED_SRC;
        script.type = "text/javascript";
        script.async = true;
        document.body.appendChild(script);
      }, LOAD_DELAY_MS),
    );
  }

  REVEAL_CHECKS_MS.forEach((delay) => {
    timers.push(window.setTimeout(revealFrame, delay));
  });

  document.addEventListener("click", scrollToCalendar);

  // The helper stays loaded for the life of the page so the widget keeps
  // resizing on viewport changes; only the pending timers are cancelled.
  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    document.removeEventListener("click", scrollToCalendar);
  };
}
