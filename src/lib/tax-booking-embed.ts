/**
 * Tax booking page (/book-tax-consultation): load the booking widget's resize
 * helper so the embedded calendar sizes itself to its content.
 *
 * The scheduler iframe is server-rendered inside the page markup, but a
 * `<script>` injected through `dangerouslySetInnerHTML` never executes in
 * React. The widget's own helper (`form_embed.js`) is therefore appended to the
 * document after mount, once React has finished hydrating this page — the
 * helper rewrites the iframe's attributes (height, scrolling, style) as soon as
 * it runs, which would otherwise be reported as an innerHTML mismatch.
 *
 * The iframe already carries a real minimum height in CSS, so the calendar is
 * visible even before (or without) the helper.
 *
 * Some widget builds park the iframe off-screen (`opacity:0;
 * visibility:hidden; position:absolute; left:-9999px`) while they measure their
 * content and only reveal it after a postMessage handshake. If that handshake
 * stalls, the card would stay an empty white panel, so `revealFrame` puts the
 * frame back in view — its own document loads independently of the helper.
 */
const EMBED_SRC = "https://draw.downrightausomewealth.com/js/form_embed.js";
const LOAD_DELAY_MS = 900;
const FRAME_ID = "B5d5AOHO9HgFuGtiXQBC_1798073952840";
const REVEAL_CHECKS_MS = [1600, 3200, 6000];
const MIN_FRAME_HEIGHT_PX = 700;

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
  if (collapsed) style.height = MIN_FRAME_HEIGHT_PX + "px";
}

export function installTaxBookingEmbed(): () => void {
  const timers: number[] = [];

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

  REVEAL_CHECKS_MS.forEach((delay) => {
    timers.push(window.setTimeout(revealFrame, delay));
  });

  // The helper stays loaded for the life of the page so the widget keeps
  // resizing on viewport changes; only the pending timers are cancelled.
  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
  };
}
