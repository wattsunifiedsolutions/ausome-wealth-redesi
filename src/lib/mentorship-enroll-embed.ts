/**
 * Tax Mentorship Enroll page: load the booking widget's resize helper.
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
 */
const EMBED_SRC = "https://link.msgsndr.com/js/form_embed.js";
const LOAD_DELAY_MS = 1200;

export function installMentorshipEnrollEmbed(): () => void {
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
  if (existing) return () => {};

  const timer = window.setTimeout(() => {
    if (document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);
  }, LOAD_DELAY_MS);

  // The helper stays loaded for the life of the page so the widget keeps
  // resizing on viewport changes; only the pending load is cancelled.
  return () => window.clearTimeout(timer);
}
