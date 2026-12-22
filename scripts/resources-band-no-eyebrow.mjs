/**
 * Resources "Not sure where to start?" band:
 *  1. remove only the PICK YOUR PATH eyebrow <p> + its dead CSS rule
 *  2. keep the gold diamond rule, heading, subline, and gold START HERE button
 *  3. START HERE -> /contact#general-contact-form (anchor is the real <form> id),
 *     with scroll-margin so the sticky header never covers the form heading.
 */
import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

const edits = [
  // 1) eyebrow markup
  ['<p class="rd2-eyebrow">PICK YOUR PATH</p>', "", 1],
  // 2) eyebrow CSS rule (dead once the element is gone)
  [
    'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-eyebrow {\n  font: 700 12.5px/1.4 Arial, Montserrat, sans-serif !important;\n  letter-spacing: 0.18em !important;\n  text-transform: uppercase !important;\n  color: #d6b783 !important;\n  margin: 0 auto 10px !important;\n  display: inline-block !important;\n  width: auto !important;\n  border: none !important;\n  border-bottom: none !important;\n  padding: 0 !important;\n  text-align: center !important;\n}\n',
    "",
    1,
  ],
];

for (const [find, replace, expected] of edits) {
  const count = src.split(find).length - 1;
  if (count !== expected) {
    console.error(`MISMATCH (${count} vs ${expected}): ${find.slice(0, 90)}`);
    process.exit(1);
  }
  src = src.split(find).join(replace);
}

// 3) clean landing on the form itself (sticky-header offset). The anchor
//    already exists: <form id="general-contact-form">.
const anchorRule = "main#main.dra-contact-page #general-contact-form{margin:0}";
if (!src.includes(anchorRule)) {
  console.error("anchor rule not found");
  process.exit(1);
}
src = src.replace(
  anchorRule,
  "main#main.dra-contact-page #general-contact-form{margin:0;scroll-margin-top:104px}",
);

fs.writeFileSync(FILE, src);
console.log("done");
