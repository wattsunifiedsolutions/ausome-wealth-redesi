import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// ---------------------------------------------------------------
// 1. Markup: drop the "Let's Connect" button, make the two paths the links
// ---------------------------------------------------------------
const ctaRe = /<a class="rd2-btn gold rd2-path-cta" href="\/contact">Let[^<]*Connect<\/a>/;
if (!ctaRe.test(s)) throw new Error("path CTA not found");

const links =
  '<div class="rd2-path-links">' +
  '<a class="rd2-path-link" href="/contact?reason=Credit">Credit Help</a>' +
  '<a class="rd2-path-link" href="/contact?reason=Tax">Tax Help</a>' +
  "</div>";

s = s.replace(ctaRe, links);

// ---------------------------------------------------------------
// 2. CSS: gold highlighted underlined text links on the navy band
// ---------------------------------------------------------------
const P = "main#main.dra-resource-directory .rd2 .rd2-paths ";

const oldCtaCss =
  P +
  ".rd2-path-cta{font-size:14px!important;letter-spacing:.02em!important;text-transform:none!important;padding:14px 34px!important;min-height:48px!important;box-shadow:0 12px 26px rgba(4,14,26,.32)!important}" +
  P +
  ".rd2-path-cta:hover{background:#f0dbb6!important}";
if (!s.includes(oldCtaCss)) throw new Error("path cta css not found");

const newCss =
  P +
  ".rd2-path-links{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 44px;margin:0 auto}" +
  P +
  ".rd2-path-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:2px 4px;font:800 16px/1.4 Arial,sans-serif!important;letter-spacing:.02em!important;color:#e8cf9a!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:4px!important;text-decoration-color:#e8cf9a!important}" +
  P +
  ".rd2-path-link:hover," +
  P +
  ".rd2-path-link:focus-visible{color:#f7e6c2!important;text-decoration-color:#f7e6c2!important}";

s = s.replace(oldCtaCss, newCss);

const oldMobileCss =
  P + ".rd2-path-cta{width:100%!important;max-width:320px!important;min-height:48px!important;padding:14px 24px!important}";
if (!s.includes(oldMobileCss)) throw new Error("mobile cta css not found");

const newMobileCss =
  P + ".rd2-path-links{gap:8px 32px}" + P + ".rd2-path-link{min-height:48px!important;padding:2px 6px}";

s = s.replace(oldMobileCss, newMobileCss);

// ---------------------------------------------------------------
// Guards
// ---------------------------------------------------------------
if (s === before) throw new Error("no changes applied");
const bandStart = s.indexOf('<section class="rd2-free rd2-paths">');
const bandEnd = s.indexOf("</style>", bandStart);
const band = s.slice(bandStart, bandEnd);
if (/Let[^<]*Connect/.test(band)) throw new Error("Let's Connect still in band");
if (!band.includes('href="/contact?reason=Credit"')) throw new Error("credit link missing");
if (!band.includes('href="/contact?reason=Tax"')) throw new Error("tax link missing");
if (band.includes("rd2-path-cta")) throw new Error("old cta class still present");

fs.writeFileSync(file, s);
console.log("ok: Credit Help / Tax Help gold links replace Let's Connect");
