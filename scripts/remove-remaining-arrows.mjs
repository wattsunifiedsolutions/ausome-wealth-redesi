/**
 * Final arrow sweep: remove every remaining decorative arrow affordance and
 * its dead CSS. Nothing here has live markup — each selector was verified to
 * have zero matching elements in the rendered pages — so labels, hrefs,
 * dropdowns, accordions and layout are untouched.
 *
 *   /tax-preparation  .tp-step-arrow (chevron drawn with a rotated border)
 *   home services     .service-arrow / .dra-service-arrow (gold ">" glyph)
 *   legacy nav        .nav-drop .caret
 */
import fs from "node:fs";

const NL = "\\n"; // page CSS lives inside JS strings with escaped newlines

function apply(file, edits) {
  let src = fs.readFileSync(file, "utf8");
  const before = src.length;
  let failed = false;
  for (const [find, replace, expected] of edits) {
    const count = src.split(find).length - 1;
    if (count !== expected) {
      console.error(`MISMATCH in ${file} (${count} found, ${expected} expected): ${find.slice(0, 100)}`);
      failed = true;
      continue;
    }
    src = src.split(find).join(replace);
  }
  if (failed) return false;
  fs.writeFileSync(file, src);
  console.log(`${file}: ${before - src.length} chars removed`);
  return true;
}

// ---------- src/content/dra-pages.ts ----------
const pageEdits = [
  // Tax preparation step chevrons (markup already gone; drop the dead rules).
  [
    NL + "#main.tax-prep-page .tp-process .tp-step-arrow{color:var(--tp-gold);font-size:18px;font-weight:700}",
    "",
    1,
  ],
  ["#main.tax-prep-page .tp-step-arrow{display:none!important}", "", 1],
  [
    NL +
      "#main.tax-prep-page.tax-prep-page .tp-step-arrow{display:flex;align-items:center;height:37px;color:#a9803b;font-size:0}",
    "",
    1,
  ],
  [
    NL +
      '#main.tax-prep-page.tax-prep-page .tp-step-arrow::before{content:"";height:1px;background:currentColor;flex:1}',
    "",
    1,
  ],
  [
    NL +
      '#main.tax-prep-page.tax-prep-page .tp-step-arrow::after{content:"";width:7px;height:7px;border-top:1px solid;border-right:1px solid;transform:rotate(45deg);margin-left:-7px}',
    "",
    1,
  ],
  ["#main.tax-prep-page.tax-prep-page .tp-step-arrow{display:none}", "", 1],
  ["#main.tax-prep-page .tp-process .tp-step-arrow{display:none!important}", "", 1],
  [
    NL +
      "html body #main.tax-prep-page.tax-prep-page .tp-process.tp-process .tp-step-arrow{display:none!important}",
    "",
    1,
  ],

  // About-page service arrow (no markup).
  ["#main .dra-service-arrow{display:table;margin:5px auto 0}", "", 1],
  ["#main .dra-services-title-break,#main .dra-about-service h3 br,#main .dra-service-arrow{display:none}", "#main .dra-services-title-break,#main .dra-about-service h3 br{display:none}", 1],
  ["#main .dra-service-arrow{display:none!important}", "", 1],

  // Home services gold arrow overrides (no markup).
  [
    NL +
      ".services .service-row.service-row:hover .service-arrow.service-arrow{transform:translateX(4px)!important;color:#A67C2E!important}",
    "",
    1,
  ],
  [
    NL + ".service-arrow.service-arrow{color:#B08A2E!important;transition:transform .2s ease,color .2s ease!important}",
    "",
    1,
  ],

  // Legacy nav caret (no markup).
  [NL + "  .nav-drop .caret{display:none}", "", 3],
];

// ---------- public/home.css ----------
const homeEdits = [
  ["   - Gold directional arrows\n", "", 1],
  [
    '/* Gold directional arrow */\n.services .service-arrow{\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  color:#C6A25F;\n  font-family:"Raleway",Arial,sans-serif;\n  font-size:clamp(22px,2vw,28px);\n  line-height:1;\n  font-weight:400;\n  transition:transform .2s ease, color .2s ease;\n  user-select:none;\n}\n.services .service-row:hover .service-arrow{\n  transform:translateX(6px);\n  color:#A98443;\n}\n\n',
    "",
    1,
  ],
  ["  .services .service-arrow{\n    font-size:20px;\n  }\n", "", 1],
  [
    "  .services .service-visual-crop,\n  .services .service-arrow,\n  .services .service-row{",
    "  .services .service-visual-crop,\n  .services .service-row{",
    1,
  ],
  [".services .service-arrow{font-size:21px}\n", "", 1],
  ["  .services .service-arrow{font-size:18px}\n", "", 1],
];

const ok1 = apply("src/content/dra-pages.ts", pageEdits);
const ok2 = apply("public/home.css", homeEdits);
if (!ok1 || !ok2) process.exit(1);
