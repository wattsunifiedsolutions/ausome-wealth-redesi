import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let src = readFileSync(file, "utf8");

// ---------------------------------------------------------------------------
// 1) Replace the conversion-section HTML block.
//    Boundaries: <div class="dra-conv-sec"> ... </div></section>
//    (the section close that follows the conv-sec container).
// ---------------------------------------------------------------------------
const htmlStart = '<div class=\\"dra-conv-sec\\">';
const htmlStartIdx = src.indexOf(htmlStart);
if (htmlStartIdx === -1) {
  console.error("conv-sec html start not found");
  process.exit(1);
}
const htmlTail = "</div></section>";
const htmlTailIdx = src.indexOf(htmlTail, htmlStartIdx);
if (htmlTailIdx === -1) {
  console.error("conv-sec html tail not found");
  process.exit(1);
}
const htmlEndIdx = htmlTailIdx + htmlTail.length;

// New compact warm-ivory two-column layout:
//  - thin gold outer border + rounded corners
//  - left: DIY option ($77/mo, "Get Started Now →" -> /credit-repair.html)
//  - centered circular OR badge between the two options
//  - right: Full-Service option ("I Will Pay More To Have It Done For Me →"
//           -> /full-service-credit-repair.html)
//  - responsive stacking below 860px
// No AI icons, no credit-score wheel/gauge column, no empty reserved space.
//
// All class names are escaped (\\") because this lives inside a single-quoted
// JS string in dra-pages.ts. Newlines are \\n for the same reason.
const newHtml = [
  '<section class=\\"dra-conv-sec\\" aria-label=\\"Choose how to start\\">',
  '<div class=\\"dra-conv-card\\">',
  '<div class=\\"dra-conv-col\\">',
  '<div class=\\"dra-conv-choice\\">',
  '<h3 class=\\"dra-conv-h\\">Start DIY Kit for $77/Mo</h3>',
  '<p class=\\"dra-conv-sub\\">Accurate filing, strategic planning, and year-round support &mdash; handled by you, guided by us.</p>',
  '<a class=\\"dra-conv-btn dra-conv-btn--gold\\" href=\\"/credit-repair.html\\">Get Started Now &rsaquo;</a>',
  "</div>",
  '<div class=\\"dra-conv-or\\" aria-hidden=\\"true\\"><span>OR</span></div>',
  '<div class=\\"dra-conv-choice\\">',
  '<h3 class=\\"dra-conv-h\\">Prefer We Handle It All For You?</h3>',
  '<p class=\\"dra-conv-sub\\">Restoration, credit building, and personalized guidance &mdash; handled end-to-end by DRA specialists.</p>',
  '<a class=\\"dra-conv-btn dra-conv-btn--navy\\" href=\\"/full-service-credit-repair.html\\">I Will Pay More To Have It Done For Me &rsaquo;</a>',
  "</div>",
  "</div>",
  '<div class=\\"dra-conv-rule\\" aria-hidden=\\"true\\"></div>',
  '<div class=\\"dra-conv-col\\">',
  '<div class=\\"dra-conv-choice\\">',
  '<h3 class=\\"dra-conv-h\\">Full-Service Credit Restoration</h3>',
  '<p class=\\"dra-conv-sub\\">A dedicated specialist manages your case from start to finish &mdash; bureau disputes, creditor challenges, and monthly coaching.</p>',
  '<a class=\\"dra-conv-btn dra-conv-btn--navy\\" href=\\"/full-service-credit-repair.html\\">Explore Full-Service Restoration &rsaquo;</a>',
  "</div>",
  "</div>",
  "</div>",
  "</section>",
].join("\\n");

src = src.slice(0, htmlStartIdx) + newHtml + src.slice(htmlEndIdx);

// ---------------------------------------------------------------------------
// 2) Replace the conversion-section CSS block.
//    The current CSS is two blocks:
//      ".dra-conv-sec{ ... }"  (the first declaration block)
//      ".dra-conv-bg{display:block!important}" ... (legacy gauge bits)
//    We replace the whole span from the first ".dra-conv-sec{" up to (but
//    not including) the start of the next non-conv style rule.
// ---------------------------------------------------------------------------
const cssStart = ".dra-conv-sec{";
const cssStartIdx = src.indexOf(cssStart);
if (cssStartIdx === -1) {
  console.error("conv-sec css start not found");
  process.exit(1);
}

// The legacy block ends right before the next section's CSS anchor we keep.
// We cut through to the ".dra-client-proof{" anchor (testimonials band) which
// comes right after all the conv-sec/gauge css in the file.
const cssEndAnchor = "/* Editorial redesign: testimonials and credit-analysis conversion sections */";
const cssEndIdx = src.indexOf(cssEndAnchor, cssStartIdx);
if (cssEndIdx === -1) {
  // fall back: cut to the next ".dra-client-proof{" rule
  const fallback = src.indexOf(".dra-client-proof{", cssStartIdx);
  if (fallback === -1) {
    console.error("conv-sec css end anchor not found");
    process.exit(1);
  }
  // cut the css block up to fallback
  const newCss = buildCss();
  src = src.slice(0, cssStartIdx) + newCss + src.slice(fallback);
} else {
  const newCss = buildCss();
  src = src.slice(0, cssStartIdx) + newCss + src.slice(cssEndIdx);
}

// ---------------------------------------------------------------------------
// 3) Remove the old responsive conv-sec overrides that referenced the gauge
//    grid columns (1fr 48px 1.15fr 40px 1.35fr) so they don't leak.
// ---------------------------------------------------------------------------
src = src.replace(
  /\\.dra-conv-grid\{position:relative;z-index:2;display:grid;grid-template-columns:1fr 48px 1\.15fr 40px 1\.35fr;align-items:center;min-height:510px;padding:40px 32px;box-sizing:border-box\}[^}]*\}/g,
  "",
);
src = src.replace(
  /@media\(max-width:1020px\)\{\.dra-conv-grid\{[^}]*\}\.dra-conv-gauge-col\{[^}]*\}\.dra-conv-divider\{display:none\}\}/g,
  "");
src = src.replace(
  /@media\(max-width:680px\)\{\.dra-conv-sec\{[^}]*\}\.dra-conv-card\{border-radius:0\}\.dra-conv-grid\{display:flex;flex-direction:column;gap:14px;padding:28px 20px 30px\}\.dra-conv-diy,\.dra-conv-dfy\{[^}]*\}\.dra-conv-or-wrap\{[^}]*\}\.dra-conv-gauge-col\{[^}]*\}\.dra-conv-diy-title,\.dra-conv-dfy-title\{[^}]*\}\.dra-conv-diy-btn,\.dra-conv-dfy-btn\{[^}]*\}\}/g,
  "");

writeFileSync(file, src, "utf8");

function buildCss() {
  return [
    ".dra-conv-sec{max-width:1140px;margin:30px auto;padding:0 16px;width:auto;background:transparent}",
    ".dra-conv-card{position:relative;display:grid;grid-template-columns:1fr 1px 1fr;gap:0;align-items:stretch;background:#F7F2E8;border:2px solid #D8B775;border-radius:22px;box-sizing:border-box;overflow:hidden}",
    ".dra-conv-col{display:flex;flex-direction:column;justify-content:center;gap:22px;padding:34px clamp(24px,4vw,52px)}",
    ".dra-conv-choice{display:flex;flex-direction:column;align-items:flex-start;gap:12px}",
    ".dra-conv-h{margin:0;color:#001B3D;font-family:\\'Noto Serif Display\\',\\'Cormorant Garamond\\',Georgia,serif;font-size:clamp(20px,1.9vw,26px);line-height:1.14;letter-spacing:-0.01em}",
    ".dra-conv-sub{margin:0;max-width:46ch;color:#475569;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;line-height:1.6}",
    ".dra-conv-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;padding:12px 22px;border-radius:8px;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1.2;text-decoration:none;transition:transform .22s ease,background .22s ease,color .22s ease}",
    ".dra-conv-btn:hover{transform:translateY(-1px)}",
    ".dra-conv-btn--gold{background:#D6B783;color:#001B3D;border:1px solid #C5A566}",
    ".dra-conv-btn--gold:hover{background:#E3C897}",
    ".dra-conv-btn--navy{background:#001B3D;color:#F7F2E8;border:1px solid #D6B783}",
    ".dra-conv-btn--navy:hover{background:#0A2A52}",
    ".dra-conv-or{display:flex;align-items:center;justify-content:center;padding:6px 0}",
    ".dra-conv-or span{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#F7F2E8;border:1px solid #D8B775;color:#A99369;font-family:Raleway,Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.14em}",
    ".dra-conv-rule{background:#E2D2B0}",
    "@media(max-width:860px){.dra-conv-card{grid-template-columns:1fr;grid-template-rows:auto 1px auto}.dra-conv-rule{width:100%;height:1px;background:#E2D2B0}.dra-conv-col{padding:30px 22px;gap:20px}}",
    "",
  ].join("\\n");
}

const verify = readFileSync(file, "utf8");
console.log("has dra-conv-sec:", /dra-conv-sec/.test(verify));
console.log("has dra-conv-card:", /dra-conv-card\{/.test(verify));
console.log("has gauge-col:", /dra-conv-gauge-col/.test(verify));
console.log("has data-fico-gauge:", /data-fico-gauge/.test(verify));
console.log("has conv-diy-icon:", /dra-conv-diy-icon/.test(verify));
console.log("has conv-dfy-icon:", /dra-conv-dfy-icon/.test(verify));
console.log("has 510px min-height:", /min-height:510px/.test(verify));
console.log("has 1.15fr 40px 1.35fr:", /1\.15fr 40px 1\.35fr/.test(verify));
console.log("DIY btn dest /credit-repair.html:", verify.includes('/credit-repair.html'));
console.log("full-service dest:", verify.includes("full-service-credit-repair.html"));
console.log("$77/Mo copy:", verify.includes("$77/Mo"));
console.log("done");