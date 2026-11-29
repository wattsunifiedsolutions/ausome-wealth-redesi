import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let src = readFileSync(file, "utf8");

const WIDGET = "Eo6P4A5bLSnnPldXZ38e";
const WIDGET_URL = "https://draw.downrightausomewealth.com/widget/booking/" + WIDGET;

const Q = String.fromCharCode(34); // "

// 1) Point the Tax Services "Book a Tax Consultation" button to the new page.
const taxBtnBefore =
  '<a class=' + Q + 'btn' + Q + ' href=' + Q + 'book-an-appointment.html' + Q + '>Book a Tax Consultation</a>';
const taxBtnAfter =
  '<a class=' + Q + 'btn' + Q + ' href=' + Q + 'tax-consultation.html' + Q + '>Book a Tax Consultation</a>';

if (!src.includes(taxBtnBefore)) {
  console.error("FAIL: tax-services Book a Tax Consultation button not found");
  process.exit(1);
}
src = src.replace(taxBtnBefore, taxBtnAfter);

// 2) Build the new tax-consultation page block, inserted after book-an-appointment.
const baIdx = src.indexOf('"book-an-appointment": {');
const baHtmlStart = src.indexOf("html: '", baIdx) + 7;
const baHtmlEnd = src.indexOf("',\n  },", baHtmlStart);
const baHtml = src.slice(baHtmlStart, baHtmlEnd);

const headerEnd = baHtml.indexOf("<main");
const footerStart = baHtml.indexOf("</main>") + 7;
const header = baHtml.slice(0, headerEnd);
const footer = baHtml.slice(footerStart);

const build = (inner) => {
  // inner uses real " for HTML attributes; the html string value uses \" escapes.
  return inner.split(Q).join('\\' + Q);
};

const heroHtml =
  '<div class="hero-navy"><div class="wrap"><div class="kicker">Tax Consultation</div><h1>Book a Tax Consultation</h1><p>Ready to talk through your tax preparation needs? Choose a date and time below to schedule your tax consultation with Down Right Ausome Wealth.</p></div></div>';

const calHtml =
  '<section class="band-white"><div class="wrap"><div class="eyebrow">Tax Consultation &bull; 30 minutes</div><h2>Schedule Your Tax Consultation</h2><p>Get your tax questions answered in 1 call! Choose a date and time below to book your tax consultation.</p>' +
  '<iframe class="calendar-frame" src="' + WIDGET_URL + '" title="Book a Tax Consultation"></iframe>' +
  '<p style="margin-top:16px;">If the calendar does not load, <a class="link-cta" href="' + WIDGET_URL + '">open the booking calendar</a> or call <a class="phone-link" href="tel:+14705161141">470 516 1141</a>.</p></div></section>';

const ctaHtml =
  '<div class="final-cta"><div class="wrap"><h2>Still have questions?</h2><p>Contact us first, and we will help you pick the right next step.</p><a class="btn" href="about.html">Contact Us</a></div></div>';

const NL = '\\' + 'n';
const cleanMain =
  '<main id="main">' + NL +
  build(heroHtml) + NL +
  build(calHtml) + NL +
  build(ctaHtml) + NL +
  '</main>';

const newHtml = header + cleanMain + footer;

if (src.includes('"tax-consultation": {')) {
  console.log("tax-consultation page already exists — replacing");
  const tcIdx = src.indexOf('"tax-consultation": {');
  const tcHtmlStart = src.indexOf("html: '", tcIdx) + 7;
  const tcHtmlEnd = src.indexOf("',\n  },", tcHtmlStart);
  src = src.slice(0, tcHtmlStart) + newHtml + src.slice(tcHtmlEnd);
} else {
  const marker = "',\n  },\n  \"interior-review\":";
  if (!src.includes(marker)) {
    console.error("FAIL: insert marker not found");
    process.exit(1);
  }
  const insertBlock =
    "',\n  },\n  \"tax-consultation\": {\n    title: \"Book a Tax Consultation | Down Right Ausome Wealth\",\n    css: \"/styles.css\",\n    html: '" +
    newHtml +
    "',\n  },\n  \"interior-review\":";
  src = src.replace(marker, insertBlock);
}

writeFileSync(file, src);
console.log("done — tax-consultation page added, tax-services button repointed");