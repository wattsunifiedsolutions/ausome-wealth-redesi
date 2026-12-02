import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
if (start === -1) { console.error("tax-mentorship key not found"); process.exit(1); }
const after = content.indexOf('\n  },\n  "interior-review', start);
if (after === -1) { console.error("end not found"); process.exit(1); }

let block = content.slice(start, after);

// 1. Replace the .tmr-reference-portrait CSS block with the exact spec.
const oldCss = 'main .tmr-reference-portrait{position:relative;overflow:hidden;aspect-ratio:75/70;width:100%;max-width:460px;margin:0 auto;border:1px solid #b89b65;border-radius:8px}main .tmr-reference-portrait img{position:absolute;max-width:none;width:213.333%;height:auto;left:0;top:0;transform:translate(-52.5%,-4.55%)}';
const newCss = 'main .tmr-reference-portrait{position:relative;width:100%;max-width:420px;aspect-ratio:1/1;height:auto;margin-left:auto;overflow:hidden;border-radius:18px;border:1.5px solid #B8924A;box-shadow:0 18px 40px rgba(11,25,44,.12);background:transparent;padding:0;box-sizing:border-box}main .tmr-reference-portrait img{width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block}main .tmr-reference-portrait .tmr-portrait-tag{position:absolute;bottom:14px;left:14px}';

if (block.includes(oldCss)) {
  block = block.replace(oldCss, newCss);
  console.log("Replaced .tmr-reference-portrait CSS");
} else {
  console.log("WARN: old CSS block not found");
}

// 2. Change hero button label from "View the Program Blueprint →" to "Enroll in the Tax Mentorship →"
const oldBtn = 'View the Program Blueprint →';
const newBtn = 'Enroll in the Tax Mentorship →';
if (block.includes(oldBtn)) {
  block = block.replace(oldBtn, newBtn);
  console.log("Changed hero button label");
} else {
  console.log("WARN: hero button label not found");
}

// 3. Add the Deneshia Renee • Founder & CEO pill inside the figure, if absent.
// The figure markup: <figure class="tmr-reference-portrait"><img ...
const oldFig = '<figure class="tmr-reference-portrait"><img src="https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd9-ca9ec8b734ad.webp" alt="Deneshia Renee in the Tax Mentorship reference photo"></figure>';
const newFig = '<figure class="tmr-reference-portrait"><img src="https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd9-ca9ec8b734ad.webp" alt="Deneshia Renee in the Tax Mentorship reference photo"><span class="tmr-portrait-tag">Deneshia Renee &bull; Founder &amp; CEO</span></figure>';

if (block.includes(oldFig)) {
  block = block.replace(oldFig, newFig);
  console.log("Added Deneshia Renee pill inside figure");
} else {
  console.log("WARN: figure markup not found");
}

// 4. Add !important overrides for any responsive rules that might conflict.
// Append a scoped override right before </style> that closes the tmr-reference style block.
// The responsive rule: @media(max-width:700px){main .tmr-hero .tmr-hero-grid{grid-template-columns:1fr}}
// That doesn't touch portrait sizing, so no conflict. But add box-sizing guard.
const responsiveGuard = '@media(max-width:700px){main .tmr-reference-portrait{max-width:420px;aspect-ratio:1/1;height:auto;margin-left:auto;box-sizing:border-box}main .tmr-reference-portrait img{width:100%;height:100%;object-fit:cover;object-position:center 15%}}';
// Insert before the responsive grid rule
const respMarker = '@media(max-width:700px){main .tmr-hero .tmr-hero-grid{grid-template-columns:1fr}}';
if (block.includes(respMarker)) {
  block = block.replace(respMarker, responsiveGuard + respMarker);
  console.log("Added responsive guard for portrait");
} else {
  console.log("WARN: responsive marker not found");
}

content = content.slice(0, start) + block + content.slice(after);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");

// Verify
const verify = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const vStart = verify.indexOf('"tax-mentorship":');
const vAfter = verify.indexOf('\n  },\n  "interior-review', vStart);
const vBlock = verify.slice(vStart, vAfter);
console.log("--- VERIFY ---");
console.log("newCss present:", vBlock.includes('max-width:420px;aspect-ratio:1/1'));
console.log("object-position center 15%:", vBlock.includes('object-position:center 15%'));
console.log("box-sizing:border-box:", vBlock.includes('box-sizing:border-box'));
console.log("pill present:", vBlock.includes('Deneshia Renee &bull; Founder'));
console.log("pill position absolute bottom 14px left 14px:", vBlock.includes('.tmr-portrait-tag{position:absolute;bottom:14px;left:14px}'));
console.log("button label changed:", vBlock.includes('Enroll in the Tax Mentorship →'));
console.log("old button label absent:", !vBlock.includes('View the Program Blueprint'));
console.log("image src preserved:", vBlock.includes('https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca'));
console.log("href preserved (#blueprint):", vBlock.includes('href="#blueprint"'));
console.log("Done");