import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// 1. Replace the portrait CSS block.
const oldCss =
  "main .tmr-reference-portrait{position:relative;overflow:hidden;aspect-ratio:75/70;width:100%;max-width:460px;margin:0 auto;border:1px solid #b89b65;border-radius:8px}main .tmr-reference-portrait img{position:absolute;max-width:none;width:213.333%;height:auto;left:0;top:0;transform:translate(-52.5%,-4.55%)}";

const newCss =
  "main .tmr-reference-portrait{position:relative;overflow:hidden;aspect-ratio:7/8;width:100%;max-width:370px;margin:0 auto;border:1.5px solid #B8924A;border-radius:18px;box-shadow:0 18px 40px rgba(11,25,44,.12);padding:0;background:transparent;box-sizing:border-box}main .tmr-reference-portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 15%;position:static;max-width:none;transform:none}main .tmr-nameplate{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(11,25,44,.82);color:#E9D6A6;font-size:12px;font-weight:600;letter-spacing:.3px;padding:6px 16px;border-radius:999px;border:1px solid rgba(184,146,74,.5);white-space:nowrap}";

if (block.includes(oldCss)) {
  block = block.replace(oldCss, newCss);
  console.log("Replaced portrait CSS");
} else {
  console.log("WARN: portrait CSS block not found");
}

// 2. Add the nameplate inside the figure (no nameplate currently in markup).
const oldFig =
  '<figure class=\\"tmr-reference-portrait\\"><img src=\\"https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp\\" alt=\\"Deneshia Renee in the Tax Mentorship reference photo\\"></figure>';

const newFig =
  '<figure class=\\"tmr-reference-portrait\\"><img src=\\"https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp\\" alt=\\"Deneshia Renee in the Tax Mentorship reference photo\\"><figcaption class=\\"tmr-nameplate\\">Deneshia Renee • Founder &amp; CEO</figcaption></figure>';

if (block.includes(oldFig)) {
  block = block.replace(oldFig, newFig);
  console.log("Added nameplate to figure");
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
console.log("aspect-ratio 7/8:", vBlock.includes("aspect-ratio:7/8"));
console.log("max-width:370px:", vBlock.includes("max-width:370px"));
console.log("border #B8924A:", vBlock.includes("border:1.5px solid #B8924A"));
console.log("object-fit:cover:", vBlock.includes("object-fit:cover"));
console.log("object-position center 15%:", vBlock.includes("object-position:center 15%"));
console.log("old 213.333 hack gone:", !vBlock.includes("width:213.333%"));
console.log("nameplate present:", vBlock.includes("tmr-nameplate"));
console.log("image URL preserved:", vBlock.includes("078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp"));
console.log("hero copy preserved:", vBlock.includes("Tax Mentorship Program"));
console.log("Done");
