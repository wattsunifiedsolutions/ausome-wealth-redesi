import fs from "fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const lines = src.split("\n");

let entryIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim() === '"tax-services": {') {
    entryIdx = i;
    break;
  }
}
if (entryIdx < 0) {
  console.log("ERR: tax-services entry not found");
  process.exit(1);
}

let htmlIdx = -1;
for (let j = entryIdx; j < entryIdx + 6; j++) {
  if (lines[j].includes("html:")) {
    htmlIdx = j;
    break;
  }
}
const line = lines[htmlIdx];
const m = line.match(/^(\s*html:\s*')(.*)(',\s*)$/);
if (!m) {
  console.log("ERR: html line not matched");
  process.exit(1);
}
const [, prefix, raw0, suffix] = m;
let raw = raw0;

// 1) booking CTAs -> in-page anchor
const bookHref = 'href="/book-tax-consultation"';
const bookCount = raw.split(bookHref).length - 1;
if (bookCount !== 3) {
  console.log("ERR: expected 3 /book-tax-consultation links, found", bookCount);
  process.exit(1);
}
raw = raw.split(bookHref).join('href="#book-tax"');

// recommended-path strip is a booking CTA on this page too
const recOld = 'class="tp-recommend" href="/book-a-consultation"';
if (!raw.includes(recOld)) {
  console.log("ERR: recommended strip link not found");
  process.exit(1);
}
raw = raw.replace(recOld, 'class="tp-recommend" href="#book-tax"');

// 2) insert the booking calendar section between the FAQ and the final navy CTA
const anchor = '<div id="tax-start"';
if (!raw.includes(anchor)) {
  console.log("ERR: tax-start anchor not found");
  process.exit(1);
}
const section =
  '<section class="tp-book" id="book-tax" aria-labelledby="book-tax-h">' +
  '<div class="tp-book-inner">' +
  '<p class="tp-book-eyebrow">Book a Tax Consultation</p>' +
  '<h2 id="book-tax-h">Choose a Time That Works for You</h2>' +
  '<p class="tp-book-lead">Pick a date and time below. We will review your situation and confirm pricing before any work begins.</p>' +
  '<div class="tp-book-frame">' +
  '<iframe src="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" allow="payment" style="width:100%;border:none;overflow:hidden" scrolling="no" id="Eo6P4A5bLSnnPldXZ38e_1797886426373" title="Book a Tax Consultation calendar"></iframe>' +
  "</div>" +
  '<p class="tp-book-help">Need help booking? Call 470-516-1141.</p>' +
  "</div>" +
  "</section>";
raw = raw.replace(anchor, section + anchor);

// 3) styles for the new section (appended at the end of the page style stack)
const css =
  "<style>" +
  "#main.tax-prep-page .tp-book{position:relative;padding:44px 20px 52px;background:linear-gradient(160deg,#fdf6ea,#fffdf8 58%,#f8eeda);border-top:1px solid #d8b675;color:#0b1f35}" +
  "#main.tax-prep-page .tp-book-inner{max-width:980px;margin:auto;text-align:center}" +
  "#main.tax-prep-page .tp-book-eyebrow{margin:0 0 8px;font:700 12px/1.2 Montserrat,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#9a6f2c}" +
  "#main.tax-prep-page .tp-book h2{margin:0 0 10px;font:600 clamp(26px,3vw,38px)/1.15 Georgia,serif;letter-spacing:-.03em;color:#0b1f35}" +
  "#main.tax-prep-page .tp-book-lead{margin:0 auto 22px;max-width:62ch;font:500 16px/1.55 Montserrat,Arial,sans-serif;color:#3a4a5e}" +
  "#main.tax-prep-page .tp-book-frame{background:#fff;border:1px solid #e2cfae;border-radius:14px;box-shadow:0 14px 34px rgba(11,31,53,.09);padding:clamp(10px,1.6vw,18px);overflow:hidden}" +
  "#main.tax-prep-page .tp-book-frame iframe{display:block;width:100%;height:880px;min-height:760px;border:0;overflow:hidden;background:#fff;border-radius:8px}" +
  "#main.tax-prep-page .tp-book-help{margin:16px 0 0;font:500 14px/1.5 Montserrat,Arial,sans-serif;color:#4a5a6e}" +
  "#main.tax-prep-page #book-tax{scroll-margin-top:96px}" +
  "@media(max-width:640px){#main.tax-prep-page .tp-book{padding:32px 14px 40px}#main.tax-prep-page .tp-book-frame iframe{height:1000px;min-height:860px}}" +
  "</style>";
const mainClose = raw.lastIndexOf("</main>");
if (mainClose < 0) {
  console.log("ERR: </main> not found");
  process.exit(1);
}
raw = raw.slice(0, mainClose) + css + raw.slice(mainClose);

lines[htmlIdx] = prefix + raw + suffix;
fs.writeFileSync(FILE, lines.join("\n"));

const v = fs.readFileSync(FILE, "utf8");
console.log("section inserted:", v.includes('id="book-tax"'));
console.log("iframe src:", v.includes("widget/booking/Eo6P4A5bLSnnPldXZ38e"));
console.log("old links gone:", !v.includes('href="/book-tax-consultation"'));
console.log("anchor links:", v.split('href="#book-tax"').length - 1);
console.log("css present:", v.includes(".tp-book-frame iframe"));
console.log("scroll margin:", v.includes("scroll-margin-top:96px"));
