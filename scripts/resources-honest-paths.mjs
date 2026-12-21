import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// ---------- 1. Replace the path section markup (image-free, honest copy) ----------
const startMark = '<section class="rd2-free rd2-paths">';
if (s.split(startMark).length - 1 !== 1) throw new Error("path section not unique");
const a = s.indexOf(startMark);
const b = s.indexOf("</section>", a) + "</section>".length;
const oldMarkup = s.slice(a, b);

const newMarkup =
  '<section class="rd2-free rd2-paths"><div class="rd2-inner">' +
  '<div class="rd2-section-head"><p class="rd2-path-lead">Pick your path</p>' +
  "<h2>Not Sure Where to Start?</h2>" +
  "<p>Pick your path — choose the next step that fits you best.</p></div>" +
  '<div class="rd2-grid rd2-path-grid">' +
  // ---- credit path ----
  '<article class="rd2-free-card rd2-path-card"><div class="rd2-path-copy">' +
  '<p class="rd2-eyebrow">Credit Path</p>' +
  "<h3>Credit Readiness Check</h3>" +
  '<p class="rd2-path-q">Want to understand where your credit stands and what to do next?</p>' +
  '<a class="rd2-gold-link" href="/contact?resource=credit-readiness-checklist">Request a Credit Readiness Check</a>' +
  "</div></article>" +
  // ---- tax path ----
  '<article class="rd2-free-card rd2-path-card"><div class="rd2-path-copy">' +
  '<p class="rd2-eyebrow">Tax Path</p>' +
  "<h3>Tax Readiness Check</h3>" +
  '<p class="rd2-path-q">Want to know what to prepare before filing your taxes?</p>' +
  '<a class="rd2-gold-link" href="/contact?resource=tax-season-readiness-guide">Request a Tax Readiness Check</a>' +
  "</div></article>" +
  "</div></div></section>";

s = s.replace(oldMarkup, newMarkup);

// ---------- 2. Replace the scoped CSS block (drop cover-art rules, compact cards) ----------
const cssStart = s.indexOf("<style>/* ===== Pick your path:");
if (cssStart < 0) throw new Error("path css block not found");
const cssEnd = s.indexOf("</style>", cssStart) + "</style>".length;
const oldCss = s.slice(cssStart, cssEnd);

const P = "main#main.dra-resource-directory .rd2 .rd2-paths ";
const LINK = P + ".rd2-path-card .rd2-gold-link";

const css =
  "<style>" +
  "/* ===== Pick your path: premium navy text cards (no cover art), gold highlighted text links ===== */" +
  P +
  ".rd2-free.rd2-paths{padding:clamp(38px,4.6vw,62px) 0 clamp(42px,5vw,66px)!important;background:linear-gradient(110deg,#0d1e33,#142b47)!important;color:#fffaf2!important}" +
  P +
  ".rd2-section-head{margin:0 auto clamp(22px,2.6vw,34px)!important;max-width:800px!important;text-align:center!important}" +
  P +
  ".rd2-section-head .rd2-path-lead{font:700 11px/1.4 Arial,sans-serif!important;letter-spacing:2.4px!important;text-transform:uppercase!important;color:#d9c49a!important;margin:0 0 12px!important}" +
  P +
  ".rd2-section-head h2{font-size:clamp(27px,3.3vw,39px)!important;line-height:1.12!important;margin:0 auto 12px!important;color:#fffaf2!important}" +
  P +
  ".rd2-section-head p:not(.rd2-path-lead){color:#f1efea!important;font-size:clamp(14px,1.1vw,16px)!important;line-height:1.55!important;margin:0 auto!important;max-width:560px!important}" +
  P +
  ".rd2-path-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:clamp(18px,2.2vw,28px)!important;align-items:stretch!important}" +
  P +
  ".rd2-free-card.rd2-path-card{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;gap:0!important;min-height:0!important;height:100%!important;padding:clamp(28px,2.8vw,40px)!important;border:1px solid #c9a66b!important;border-radius:14px!important;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))!important;box-shadow:0 18px 40px rgba(4,14,26,.3)!important}" +
  P +
  ".rd2-path-card>.rd2-path-copy{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;width:100%!important;min-width:0!important;min-height:0!important;flex:1 1 auto!important;gap:0!important}" +
  P +
  ".rd2-path-card .rd2-eyebrow{font:700 10px/1.4 Arial,sans-serif!important;letter-spacing:1.8px!important;text-transform:uppercase!important;color:#d6bc8e!important;margin:0 0 12px!important}" +
  P +
  ".rd2-path-card h3{font-size:clamp(21px,2vw,26px)!important;line-height:1.14!important;margin:0 0 14px!important;color:#fffaf2!important;max-width:100%!important}" +
  P +
  ".rd2-path-card .rd2-path-q{font-size:clamp(13.5px,1.05vw,15px)!important;line-height:1.6!important;color:#f6f4ed!important;margin:0 0 22px!important;max-width:32ch!important}" +
  LINK +
  "{font-family:Raleway,Arial,sans-serif!important;font-size:13px!important;font-weight:700!important;letter-spacing:.26px!important;line-height:1.6!important;color:#A67C2E!important;-webkit-text-fill-color:#A67C2E!important;text-shadow:none!important;text-transform:none!important;text-align:center!important;text-decoration-line:underline!important;text-decoration-style:solid!important;text-decoration-color:#AA9369!important;text-decoration-thickness:2px!important;text-underline-offset:4px!important;background:none!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;outline:0!important;padding:0!important;display:inline-block!important;align-self:center!important;margin:auto 0 0!important;filter:none!important;transition:color .2s ease,text-decoration-color .2s ease!important}" +
  LINK +
  ":hover{color:#8A5A24!important;-webkit-text-fill-color:#8A5A24!important;text-decoration-color:#A67C2E!important;background:none!important;border:0!important;box-shadow:none!important}" +
  LINK +
  ":focus-visible{outline:2px solid #A67C2E!important;outline-offset:3px!important;border-radius:2px!important}" +
  "@media(max-width:760px){" +
  P +
  ".rd2-path-grid{grid-template-columns:1fr!important;gap:16px!important}" +
  P +
  ".rd2-free-card.rd2-path-card{padding:24px 20px!important}" +
  LINK +
  "{display:block!important;width:auto!important;min-height:44px!important;padding:12px 0!important;margin:auto 0 0!important}}" +
  "</style>";

s = s.replace(oldCss, css);

if (s === before) throw new Error("no changes applied");
if (/checklist/i.test(s.slice(s.indexOf(startMark), s.indexOf(startMark) + 4000).replace(/credit-readiness-checklist/g, "")))
  throw new Error("checklist text still present in path section");

fs.writeFileSync(file, s);
console.log("ok: honest path copy + image-free cards; css bytes:", css.length);
