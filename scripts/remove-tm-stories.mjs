import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// 1. Remove the CSS rules for the stories section.
const cssRules = [
  ".tm-stories-section {\\n  padding: 80px 0;\\n  background: #F4F0E9;\\n  border-bottom: 1px solid rgba(214, 183, 131, 0.25);\\n}\\n",
  ".tm-stories-grid {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 28px;\\n}\\n",
  ".tm-story-card {\\n  position: relative;\\n  padding: 0 20px;\\n  border-right: 1px solid rgba(214, 183, 131, 0.35);\\n  display: flex;\\n  flex-direction: column;\\n}\\n",
  ".tm-story-card:last-child {\\n  border-right: none;\\n}\\n",
  ".tm-story-quote-mark {\\n  font-family: \\'Noto Serif Display\\', Georgia, serif;\\n  font-size: 42px;\\n  line-height: 1;\\n  color: #B89657;\\n  margin-bottom: 8px;\\n}\\n",
  ".tm-story-text {\\n  font-family: \\'Noto Serif Display\\', Georgia, serif;\\n  font-style: italic;\\n  font-size: 15.5px;\\n  line-height: 1.55;\\n  color: #001B3D;\\n  margin: 0 0 16px;\\n  flex-grow: 1;\\n}\\n",
  ".tm-story-stars {\\n  color: #D6B783;\\n  font-size: 16px;\\n  letter-spacing: 2px;\\n  margin-bottom: 8px;\\n}\\n",
  ".tm-story-author {\\n  font-size: 13.5px;\\n  font-weight: 700;\\n  color: #475569;\\n}\\n",
];

let cssRemoved = 0;
for (const rule of cssRules) {
  if (block.includes(rule)) {
    block = block.replace(rule, "");
    cssRemoved++;
  }
}

// Also remove the responsive stories rules inside @media blocks.
const respStories = "  .tm-stories-grid {\\n    grid-template-columns: 1fr;\\n    gap: 32px;\\n  }\\n";
if (block.includes(respStories)) {
  block = block.replace(respStories, "");
  cssRemoved++;
}
const respStoryCard = "  .tm-story-card {\\n    border-right: none;\\n    border-bottom: 1px solid rgba(214, 183, 131, 0.35);\\n    padding: 0 0 24px;\\n  }\\n";
if (block.includes(respStoryCard)) {
  block = block.replace(respStoryCard, "");
  cssRemoved++;
}
const respStoryCardLast = "  .tm-story-card:last-child {\\n    border-bottom: none;\\n  }\\n";
if (block.includes(respStoryCardLast)) {
  block = block.replace(respStoryCardLast, "");
  cssRemoved++;
}
console.log("CSS rules removed:", cssRemoved);

// 2. Remove the HTML section for Client Success Stories.
// Find the <section ... tm-stories-section ...> ... </section> block in the HTML portion.
const htmlMarker = 'class="tm-stories-section"';
const htmlIdx = block.indexOf(htmlMarker);
let htmlRemoved = false;
if (htmlIdx !== -1) {
  // Walk back to the opening <section
  const secOpen = block.lastIndexOf("<section", htmlIdx);
  // Find the matching </section> for this section.
  // The stories section closes with </section> followed by </div></div> wrappers.
  // Locate the first </section> after the opening that balances.
  let depth = 0;
  let i = secOpen;
  let secClose = -1;
  while (i < block.length) {
    const openAt = block.indexOf("<section", i);
    const closeAt = block.indexOf("</section>", i);
    if (closeAt === -1) break;
    if (openAt !== -1 && openAt < closeAt) {
      depth++;
      i = openAt + 8;
    } else {
      depth--;
      i = closeAt + 10;
      if (depth === 0) { secClose = closeAt + 10; break; }
    }
  }
  if (secClose !== -1) {
    // Also strip trailing wrapper divs that belong to the stories section layout.
    // The pattern after </section> is: </div></div>\n\n    \n\n    <section class="tm-cta-banner">
    const tail = block.slice(secClose, secClose + 60);
    const wrapperMatch = tail.match(/^<\/div><\/div>\\n\\n    \\n\\n/);
    let endIdx = secClose;
    if (wrapperMatch) {
      endIdx = secClose + wrapperMatch[0].length;
    }
    const removed = block.slice(secOpen, endIdx);
    block = block.slice(0, secOpen) + block.slice(endIdx);
    htmlRemoved = true;
    console.log("HTML stories section removed, length:", removed.length);
  } else {
    console.log("WARN: could not balance section close");
  }
} else {
  console.log("WARN: stories HTML section not found");
}

content = content.slice(0, start) + block + content.slice(after);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");

// Verify
const verify = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const vStart = verify.indexOf('"tax-mentorship":');
const vAfter = verify.indexOf('\n  },\n  "interior-review', vStart);
const vBlock = verify.slice(vStart, vAfter);
console.log("--- VERIFY ---");
console.log("tm-stories-section present:", vBlock.includes("tm-stories-section"));
console.log("tm-story-card present:", vBlock.includes("tm-story-card"));
console.log("Keisha present:", vBlock.includes("Keisha"));
console.log("Brandon present:", vBlock.includes("Brandon"));
console.log("Alicia present:", vBlock.includes("Alicia"));
console.log("tm-path-section preserved:", vBlock.includes("tm-path-section"));
console.log("tm-blueprint preserved:", vBlock.includes("tm-blueprint"));
console.log("tm-cta-banner preserved:", vBlock.includes("tm-cta-banner"));
console.log("hero preserved:", vBlock.includes("tm-hero"));
console.log("Done");
