import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// The figure uses escaped double quotes (\") in the TS single-quoted string
const oldFig = '<figure class=\\"tmr-reference-portrait\\"><img src=\\"https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd9-ca9ec8b734ad.webp\\" alt=\\"Deneshia Renee in the Tax Mentorship reference photo\\"></figure>';
const newFig = '<figure class=\\"tmr-reference-portrait\\"><img src=\\"https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd9-ca9ec8b734ad.webp\\" alt=\\"Deneshia Renee in the Tax Mentorship reference photo\\"><span class=\\"tmr-portrait-tag\\">Deneshia Renee &bull; Founder &amp; CEO</span></figure>';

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
console.log("pill present:", vBlock.includes('Deneshia Renee &bull; Founder'));
console.log("pill inside figure:", vBlock.includes('tmr-portrait-tag\\">Deneshia Renee'));
console.log("href #blueprint preserved:", vBlock.includes('href=\\"#blueprint\\"'));
console.log("image src preserved:", vBlock.includes('078bc5ca-6eac-4342-9fd9-ca9ec8b734ad'));
console.log("Enroll button label:", vBlock.includes('Enroll in the Tax Mentorship'));
console.log("Done");