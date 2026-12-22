/**
 * Remove every decorative arrow from the site source.
 *
 * 1. /tax-preparation  — 3 x <span class="dp-step-arrow">→</span> + dead CSS
 * 2. /tax-mentorship   — 2 x <div class="tm-path-arrow">&rarr;</div> + dead CSS
 * 3. /diy-credit-repair — the arrow circle inside the "Get Started Today" pill
 *
 * Labels, hrefs and behaviour are untouched: every arrow here was purely
 * decorative (the two step arrows were already display:none).
 */
import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const NL = "\\n"; // the page HTML/CSS lives in strings with literal \n escapes
let src = fs.readFileSync(FILE, "utf8");
const before = src.length;

const edits = [
  // ---- 1. Tax preparation step arrows (markup + dead CSS) ----
  ['<span class="dp-step-arrow">→</span>', "", 3],
  [
    "#dra-path .dp-step-arrow,#dra-path .dp-process-book{display:none}",
    "#dra-path .dp-process-book{display:none}",
    1,
  ],

  // ---- 2. Tax mentorship path arrows (markup + dead CSS) ----
  [
    "          <div class=\"tm-path-arrow\">&rarr;</div>" + NL,
    "",
    2,
  ],
  [
    ".tm-path-arrow {" +
      NL +
      "  color: #D6B783;" +
      NL +
      "  font-size: 24px;" +
      NL +
      "  padding: 0 16px;" +
      NL +
      "}" +
      NL,
    "",
    1,
  ],
  [
    ".tm-path-arrow {" + NL + "    display: none;" + NL + "  }" + NL,
    "",
    1,
  ],
  ["main .tm-path-section .tm-path-arrow{display:none}", "", 1],
  ["main .tm-path-arrow{display:none}", "", 1],
  ["main .tm-reference-bottom .tm-path-arrow{display:none}" + NL, "", 1],

  // ---- 3. DIY / Guided Credit Repair "Get Started Today" arrow circle ----
  [
    "          Get Started Today" +
      NL +
      '          <span class="dfy-mock-btn-circle-arrow" aria-hidden="true">' +
      NL +
      '            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
      NL +
      '              <path d="M6 10h8m-3-3l3 3-3 3"/>' +
      NL +
      "            </svg>" +
      NL +
      "          </span>" +
      NL,
    "          Get Started Today" + NL,
    1,
  ],
  [
    ".dfy-mock-btn-circle-arrow {" +
      NL +
      "  display: inline-flex;" +
      NL +
      "  align-items: center;" +
      NL +
      "  justify-content: center;" +
      NL +
      "  width: 26px;" +
      NL +
      "  height: 26px;" +
      NL +
      "  border-radius: 50%;" +
      NL +
      "  border: 1.8px solid #07172d;" +
      NL +
      "  color: #07172d;" +
      NL +
      "  flex-shrink: 0;" +
      NL +
      "}" +
      NL,
    "",
    1,
  ],
];

let failed = false;
for (const [find, replace, expected] of edits) {
  const count = src.split(find).length - 1;
  if (count !== expected) {
    console.error(`MISMATCH (${count} found, ${expected} expected): ${find.slice(0, 90)}`);
    failed = true;
    continue;
  }
  src = src.split(find).join(replace);
}

if (failed) process.exit(1);

fs.writeFileSync(FILE, src);
console.log(`OK — ${before - src.length} chars removed from ${FILE}`);
