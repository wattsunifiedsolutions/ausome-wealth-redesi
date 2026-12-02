import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf("tax-mentorship:");
const htmlStart = content.indexOf("html: '", start) + 7;
const htmlEnd = content.indexOf("',\n    css: '", htmlStart);
let html = content.slice(htmlStart, htmlEnd);

// ---------------------------------------------------------------------------
// 1. Reorder: move the tm-cta-section to come BEFORE the faq-link so the
//    closing CTA banner sits directly below the two columns, with the FAQ
//    link + footer still below it. Currently order is: faq-link, cta. Swap.
// ---------------------------------------------------------------------------
const faqBlock = `<div class="tm-faq-link"><p>Have questions? <a href="/faqs.html#tax-mentorship">View our FAQs</a></p></div>`;
const ctaBlock = `<section class="tm-cta-section">\n      <div class="tm-container">\n        <h2 class="tm-cta-title">Ready to Build Your Tax <em>Career or Business?</em></h2>\n        <p class="tm-cta-desc">Join the DRA Tax Mentorship Program and get the training, tools, and support to succeed.</p>\n        <a href="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" class="tm-btn-primary" target="_blank" rel="noopener noreferrer">\n          Enroll in the Tax Mentorship &rarr;\n        </a>\n      </div>\n    </section>`;

const oldOrder = faqBlock + "\\n" + ctaBlock.replace(/\n/g, "\\n");
// Build the desired order: cta first, then faq-link
const newCtaBlock = `<section class="tm-cta-banner">\n      <div class="tm-cta-banner-inner">\n        <div class="tm-cta-banner-text">\n          <h2 class="tm-cta-title">Ready to Build Your Tax <em>Career or Business?</em></h2>\n          <p class="tm-cta-desc">Join the DRA Tax Mentorship Program and get the training, tools, and support to succeed.</p>\n        </div>\n        <a href="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" class="tm-btn-primary" target="_blank" rel="noopener noreferrer">\n          Enroll in the Tax Mentorship &rarr;\n        </a>\n      </div>\n    </section>`;
const newOrder = newCtaBlock.replace(/\n/g, "\\n") + "\\n" + faqBlock;

if (html.includes(oldOrder)) {
  html = html.replace(oldOrder, newOrder);
  console.log("Reordered CTA before FAQ link + converted to banner layout");
} else {
  console.log("WARN: could not find old faq+cta order to swap");
}

// ---------------------------------------------------------------------------
// 2. Append scoped CSS for the new compact rounded navy CTA banner and
//    tighten the reference-bottom two-column layout (top-aligned, even
//    spacing, same centered container as preceding sections).
//    Insert right before the closing </style> of the second reference-bottom
//    style block (the one at 272161).
// ---------------------------------------------------------------------------
const newCss =
  "main .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}" +
  "main .tm-reference-bottom #blueprint{display:flex;flex-direction:column;background:#0b192c;border:1px solid #c8a252;border-radius:12px;padding:24px 20px;min-height:100%}" +
  "main .tm-reference-bottom #blueprint>.tm-container{display:flex;flex:1;flex-direction:column}" +
  "main .tm-reference-bottom .tm-blueprint-header{margin:0 0 16px;text-align:center}" +
  "main .tm-reference-bottom .tm-blueprint-header h2{font-size:clamp(20px,2.7vw,32px);line-height:1.08}" +
  "main .tm-reference-bottom .tm-blueprint-grid{gap:10px 16px}" +
  "main .tm-reference-bottom .tm-blueprint-item{display:flex;align-items:flex-start;gap:6px;font-size:13px;line-height:1.35}" +
  "main .tm-reference-side{min-width:0;display:flex;flex-direction:column;gap:24px}" +
  "main .tm-reference-side :is(.tm-path-section,.tm-stories-section){padding:0;background:transparent;margin:0}" +
  "main .tm-reference-side .tm-section-header{margin:0 0 12px}" +
  "main .tm-reference-side .tm-section-header h2{font:700 clamp(21px,2.6vw,30px)/1.1 Georgia,serif;margin:0}" +
  "main .tm-reference-side .tm-path-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}" +
  "main .tm-reference-side .tm-path-step{min-width:0;padding:12px;background:#fff;border:1px solid #ddd3bd;border-radius:8px}" +
  "main .tm-reference-side .tm-path-step h3{margin:6px 0;font-size:14px}" +
  "main .tm-reference-side .tm-path-step p{margin:0;font-size:12px;line-height:1.3}" +
  "main .tm-reference-side .tm-stories-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}" +
  "main .tm-reference-side .tm-story-card{min-width:0;padding:12px;background:#fff;border:1px solid #ddd3bd;box-shadow:none;border-radius:8px}" +
  "main .tm-reference-side .tm-story-card p{margin:0 0 8px;font-size:12px;line-height:1.35}" +
  // Compact rounded navy CTA banner spanning combined width
  "main .tm-cta-banner{max-width:1200px;margin:0 auto;padding:0 24px 32px;background:transparent}" +
  "main .tm-cta-banner .tm-cta-banner-inner{display:flex;align-items:center;justify-content:space-between;gap:24px;background:#0B192C;border:1px solid #B8924A;border-radius:14px;padding:28px 32px}" +
  "main .tm-cta-banner .tm-cta-banner-text{flex:1;min-width:0}" +
  "main .tm-cta-banner .tm-cta-title{font-size:clamp(22px,2.6vw,32px);line-height:1.15;margin:0 0 6px;color:#fff;text-align:left}" +
  "main .tm-cta-banner .tm-cta-desc{font-size:15px;color:#E8E0D5;margin:0;max-width:none;text-align:left}" +
  "main .tm-cta-banner .tm-btn-primary{flex-shrink:0;white-space:nowrap}" +
  "@media(max-width:760px){main .tm-reference-bottom{grid-template-columns:1fr;gap:20px}main .tm-cta-banner .tm-cta-banner-inner{flex-direction:column;align-items:stretch;text-align:center;padding:24px 20px}main .tm-cta-banner .tm-cta-title,main .tm-cta-banner .tm-cta-desc{text-align:center}main .tm-cta-banner .tm-btn-primary{align-self:center}}";

// Insert before the closing </style> of the second ref-bottom style block.
// That style block ends with: ...grid-template-columns:1fr}}</style>
const secondStyleStart = html.indexOf("<style>main .tm-reference-bottom{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;");
if (secondStyleStart !== -1) {
  const styleEnd = html.indexOf("</style>", secondStyleStart);
  html = html.slice(0, styleEnd) + newCss + html.slice(styleEnd);
  console.log("Appended scoped CSS before second ref-bottom style close");
} else {
  // fallback: insert before the first ref-bottom style close
  const fb = html.indexOf("<style>main .tm-reference-bottom{display:grid;");
  if (fb !== -1) {
    const styleEnd = html.indexOf("</style>", fb);
    html = html.slice(0, styleEnd) + newCss + html.slice(styleEnd);
    console.log("Appended scoped CSS before first ref-bottom style close (fallback)");
  } else {
    console.log("WARN: no ref-bottom style block found to append CSS");
  }
}

content = content.slice(0, htmlStart) + html + content.slice(htmlEnd);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Done.");
