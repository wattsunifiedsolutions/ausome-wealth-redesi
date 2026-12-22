/**
 * Credit onboarding page: load the inline form widget's resize helper.
 *
 * The form iframe is server-rendered inside the page markup, but a `<script>`
 * injected through `dangerouslySetInnerHTML` never executes in React. The
 * widget's own helper (`form_embed.js`) is therefore appended to the document
 * after mount so the form can report its real height and the iframe can size
 * itself to the content instead of showing an inner scrollbar.
 *
 * The iframe already carries a real height in CSS (1656px, the widget's own
 * `data-height`), so the form is visible even if the helper never loads.
 */
const EMBED_SRC = "https://draw.downrightausomewealth.com/js/form_embed.js";
const LOAD_DELAY_MS = 900;
const FRAME_ID = "inline-nxYXLUbIZx3kvkLt3o2F";
const REVEAL_CHECKS_MS = [1600, 3200, 6000];

/**
 * Safety net: some widget builds park the iframe off-screen while they measure
 * their content and only reveal it after a postMessage handshake. If that
 * handshake stalls the form would stay invisible, so put the frame back in
 * view — its own document loads independently of the helper.
 */
function revealFrame() {
  const frame = document.getElementById(FRAME_ID);
  if (!(frame instanceof HTMLIFrameElement)) return;
  const style = frame.style;
  const hidden =
    style.visibility === "hidden" ||
    style.opacity === "0" ||
    style.position === "absolute" ||
    style.display === "none";
  const collapsed = !style.height || parseFloat(style.height) < 400;
  if (!hidden && !collapsed) return;
  style.visibility = "visible";
  style.opacity = "1";
  style.position = "relative";
  style.left = "auto";
  style.top = "auto";
  style.pointerEvents = "auto";
  style.display = "block";
  if (collapsed) style.height = "1656px";
}

export function installOnboardingEmbed(): () => void {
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
