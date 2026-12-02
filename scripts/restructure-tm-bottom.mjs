import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// 1. Replace the two-column grid CSS for .tm-reference-bottom with a single-column stack.
//    The last (winning) declaration block sets display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)
//    We override it to a single column and remove the side-column styling constraints.
const oldGrid = "main .tm-reference-bottom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}";
const newGrid = "main .tm-reference-bottom{display:flex;flex-direction:column;gap:28px;max-width:1200px;margin:0 auto;padding:32px 24px;background:#FBF9F5}";
if (block.includes(oldGrid)) {
  block = block.replace(oldGrid, newGrid);
  console.log("Replaced grid -> flex column");
} else {
  console.log("WARN: grid CSS not found");
}

// 2. Remove the .tm-reference-side wrapper styling that constrained the side column,
//    and replace path styling so it becomes a compact horizontal row.
//    Find the side block starting at "main .tm-reference-side{min-width:0;d"
const sideStart = block.indexOf("main .tm-reference-side{min-width:0;d");
if (sideStart !== -1) {
  // Find the end of this CSS declaration run (next "}" that closes a top-level rule sequence
  // before the @media or </style>). We'll cut up to the next "@media" or "</style>".
  let cutEnd = block.indexOf("@media", sideStart);
  if (cutEnd === -1) cutEnd = block.indexOf("</style>", sideStart);
  const removed = block.slice(sideStart, cutEnd);
  block = block.slice(0, sideStart) + block.slice(cutEnd);
  console.log("Removed side CSS block, length:", removed.length);
} else {
  console.log("WARN: side CSS block not found");
}

// 3. Add new compact Growth Path CSS right before the closing </style> of the last style block.
const growthCss =
  "main .tm-path-section{background:#FBF9F5;padding:0}main .tm-path-section .tm-section-header{margin:0 0 14px}main .tm-path-section .tm-section-title{font-size:clamp(20px,2.6vw,30px)}main .tm-path-grid{display:flex;align-items:stretch;justify-content:center;gap:14px}main .tm-path-step{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:14px 12px;background:#fff;border:1px solid rgba(184,146,74,0.25);border-radius:10px}main .tm-path-num{width:30px;height:30px;border-radius:50%;background:#B8924A;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;margin-bottom:8px}main .tm-path-step h3{font-size:16px;margin:0 0 4px;color:#0B192C}main .tm-path-step p{font-size:12.5px;line-height:1.4;margin:0;color:#475569}main .tm-path-arrow{display:none}@media(max-width:760px){main .tm-path-grid{flex-direction:column;gap:10px}}";

// Insert before the LAST </style> in the block
const lastStyleClose = block.lastIndexOf("</style>");
if (lastStyleClose !== -1) {
  block = block.slice(0, lastStyleClose) + growthCss + block.slice(lastStyleClose);
  console.log("Inserted growth CSS before last </style>");
} else {
  console.log("WARN: no </style> found");
}

// 4. Restructure the HTML: move the path section out of tm-reference-side, remove the
//    tm-reference-side wrapper, and place path + cta directly after the blueprint section
//    inside tm-reference-bottom.
// Current HTML:
//   <div class="tm-reference-bottom"><section class="tm-blueprint-section" ...>...</section><div class="tm-reference-side"><section class="tm-path-section">...</section>    <section class="tm-cta-banner">...</section>\n<div class="tm-faq-link">...
// Target:
//   <div class="tm-reference-bottom"><section class="tm-blueprint-section" ...>...</section><section class="tm-path-section">...</section><section class="tm-cta-banner">...</section></div>\n<div class="tm-faq-link">...

const sideDivOpen = '<div class=\\"tm-reference-side\\">';
const sideDivIdx = block.indexOf(sideDivOpen);
if (sideDivIdx !== -1) {
  // Remove the opening <div class="tm-reference-side">
  block = block.replace(sideDivOpen, "");
  console.log("Removed tm-reference-side opening div");
} else {
  console.log("WARN: side opening div not found");
}

// Now close tm-reference-bottom right after the cta-banner </section> and before the faq-link.
// Find the cta-banner section close.
const ctaBannerClose = block.indexOf("</section>", block.indexOf("tm-cta-banner"));
if (ctaBannerClose !== -1) {
  const afterCta = ctaBannerClose + "</section>".length;
  // Insert </div> to close tm-reference-bottom here
  block = block.slice(0, afterCta) + "</div>" + block.slice(afterCta);
  console.log("Closed tm-reference-bottom after cta banner");
} else {
  console.log("WARN: cta banner close not found");
}

// Remove the now-orphaned closing </div> that used to close tm-reference-side / tm-reference-bottom
// (the one right before tm-faq-link). Find the sequence: </section>\n<div class="tm-faq-link">
// After our insert there is: </section></div>\n<div class="tm-faq-link">  -- but there was already
// a trailing </div> from the original structure. Let's check and remove a duplicate.
// Original had: ...</section>\n<div class="tm-faq-link">... and the tm-reference-bottom div was
// never closed in original (it wrapped through faq). We added one </div>. Verify no extra.
// Check the region around faq:
const faqIdx = block.indexOf("tm-faq-link");
console.log("Around faq:", JSON.stringify(block.slice(faqIdx - 40, faqIdx + 30)));

content = content.slice(0, start) + block + content.slice(after);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");

// Verify
const verify = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const vStart = verify.indexOf('"tax-mentorship":');
const vAfter = verify.indexOf('\n  },\n  "interior-review', vStart);
const vBlock = verify.slice(vStart, vAfter);
console.log("--- VERIFY ---");
console.log("tm-reference-side div present:", vBlock.includes('<div class=\\"tm-reference-side\\">'));
console.log("tm-reference-bottom present:", vBlock.includes("tm-reference-bottom"));
console.log("tm-path-section present:", vBlock.includes("tm-path-section"));
console.log("tm-blueprint present:", vBlock.includes("tm-blueprint"));
console.log("tm-cta-banner present:", vBlock.includes("tm-cta-banner"));
console.log("tm-faq-link present:", vBlock.includes("tm-faq-link"));
console.log("Keisha present:", vBlock.includes("Keisha"));
console.log("Done");
