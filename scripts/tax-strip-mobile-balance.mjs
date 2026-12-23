// The filing strip now has three buttons (Help Me Choose removed). On phones the
// old 4-button swipe row clipped the third pill, so lay the three out as a
// balanced 2-column grid with the third spanning the full width (matching the
// tablet treatment), and drop to a single column on very narrow screens.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const START =
  "@media(max-width:699px){html body #main.tax-prep-page.tax-prep-page .tp-filing-strip{padding:22px 0 20px!important;overflow:hidden!important}";
const END_MARK =
  "html body #main.tax-prep-page.tax-prep-page .tp-filing-help-line{margin:0 20px!important;text-align:left!important}}";

const start = src.indexOf(START);
if (start < 0) throw new Error("mobile strip block start not found");
const end = src.indexOf(END_MARK, start);
if (end < 0) throw new Error("mobile strip block end not found");
const endIdx = end + END_MARK.length;

const P = "html body #main.tax-prep-page.tax-prep-page";
const block =
  `@media(max-width:699px){${P} .tp-filing-strip{padding:22px 0 20px!important;overflow:hidden!important}` +
  `${P} .tp-filing-inner{display:block!important;padding:0!important}` +
  `${P} .tp-filing-title{padding:0 20px!important;text-align:left!important}` +
  `${P} .tp-filing-choices{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;overflow:visible!important;padding:6px 20px 12px!important}` +
  `${P} .tp-filing-card{min-width:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}` +
  `${P} .tp-filing-card:nth-child(3){grid-column:1/-1!important}` +
  `${P} .tp-filing-card h3,${P} .tp-filing-card p,${P} .tp-filing-card span{display:none!important}` +
  `${P} .tp-filing-card-links{display:flex!important}` +
  `${P} .tp-filing-card-links a{display:inline-flex!important;width:100%!important;max-width:none!important;height:44px!important;min-height:44px!important;margin:0!important;padding:0 8px!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important;font-size:14px!important;border-radius:999px!important}}` +
  `@media(max-width:360px){${P} .tp-filing-choices{grid-template-columns:1fr!important}${P} .tp-filing-card:nth-child(3){grid-column:auto!important}${P} .tp-filing-card-links a{font-size:13px!important}}`;

src = src.slice(0, start) + block + src.slice(endIdx);
writeFileSync(FILE, src);
console.log("replaced", endIdx - start, "chars with", block.length);
