// Remove the embedded booking calendar section ("Choose a Time That Works for
// You") from the Tax Preparation page, along with its now-dead CSS, and point
// the page's booking CTAs at the dedicated booking page so no anchor dangles.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");
const before = src;

// 1. Section markup (heading + lead + calendar iframe).
const SECTION_START = '<section class="tp-book" id="book-tax"';
const SECTION_END = "</section>";
const s = src.indexOf(SECTION_START);
if (s === -1) throw new Error("tp-book section not found");
const e = src.indexOf(SECTION_END, s);
if (e === -1) throw new Error("tp-book section end not found");
src = src.slice(0, s) + src.slice(e + SECTION_END.length);

// 2. Dead CSS for the removed section.
const CSS_START = "#main.tax-prep-page .tp-book{position:relative";
const CSS_END = ".tp-book-frame iframe{height:900px;min-height:780px}}";
const cs = src.indexOf(CSS_START);
if (cs === -1) throw new Error("tp-book css not found");
const ce = src.indexOf(CSS_END, cs);
if (ce === -1) throw new Error("tp-book css end not found");
src = src.slice(0, cs) + src.slice(ce + CSS_END.length);

// 3. Dead `.tp-book-primary` rule (no markup uses it).
const PRIMARY_START = "html body #main.tax-prep-page.tax-prep-page .tp-book-primary{";
const ps = src.indexOf(PRIMARY_START);
if (ps !== -1) {
  const pe = src.indexOf("}", ps);
  src = src.slice(0, ps) + src.slice(pe + 1);
}

// 4. Booking CTAs: the in-page anchor is gone, so send them to the booking page.
const anchors = src.split('href="#book-tax"').length - 1;
src = src.split('href="#book-tax"').join('href="/book-a-consultation"');

if (src === before) {
  console.log("nothing changed");
  process.exit(0);
}
writeFileSync(FILE, src);
console.log(`ok — removed section + css, repointed ${anchors} booking CTA(s)`);
