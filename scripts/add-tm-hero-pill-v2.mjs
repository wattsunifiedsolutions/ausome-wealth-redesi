import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// Extract the exact figure markup from the block
const figIdx = block.indexOf("<figure");
const figEnd = block.indexOf("</figure>", figIdx) + 9; // include </figure>
const oldFig = block.slice(figIdx, figEnd);

// Build the new figure with the pill inserted before </figure>
// The file uses literal backslash-quote (\") for HTML attributes.
const pillMarkup = '<span class=\\"tmr-portrait-tag\\">Deneshia Renee &bull; Founder &amp; CEO</span>';
const newFig = oldFig.replace("</figure>", pillMarkup + "</figure>");

if (block.includes(oldFig)) {
  block = block.replace(oldFig, newFig);
  console.log("Added pill inside figure");
} else {
  console.log("WARN: figure markup not found");
}

content = content.slice(0, start) + block + content.slice(after);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");

// Verify
const verify = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const vStart = verify.indexOf('"tax-mentorship":');
const vAfter = verify.indexOf('\n  },\n  "interior-review', vStart);
const vBlock = verify.slice(vStart, vAfter);
console.log("--- VERIFY ---");
console.log("pill present:", vBlock.includes("Deneshia Renee &bull; Founder"));
console.log("pill inside figure (class + text):", vBlock.includes('class=\\"tmr-portrait-tag\\">Deneshia Renee'));
console.log("href #blueprint preserved:", vBlock.includes('href=\\"#blueprint\\"'));
console.log("image src preserved:", vBlock.includes("078bc5ca-6eac-4342-9fd9-ca9ec8b734ad"));
console.log("Enroll button label:", vBlock.includes("Enroll in the Tax Mentorship"));
console.log("Done");