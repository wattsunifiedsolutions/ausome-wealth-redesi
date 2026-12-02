import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
const after = content.indexOf('\n  },\n  "interior-review', start);
let block = content.slice(start, after);

// Replace the portrait IMG CSS: switch from object-fit:cover to absolute clipping.
const oldImgCss =
  "main .tmr-reference-portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 15%;position:static;max-width:none;transform:none}";

const newImgCss =
  "main .tmr-reference-portrait img{position:absolute;max-width:none;width:321.74%;height:auto;left:-186.96%;top:-2.23%;display:block;object-fit:none;transform:none}";

if (block.includes(oldImgCss)) {
  block = block.replace(oldImgCss, newImgCss);
  console.log("Replaced portrait IMG CSS -> absolute clipping");
} else {
  console.log("WARN: portrait IMG CSS not found");
}

content = content.slice(0, start) + block + content.slice(after);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");

// Verify
const verify = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const vStart = verify.indexOf('"tax-mentorship":');
const vAfter = verify.indexOf('\n  },\n  "interior-review', vStart);
const vBlock = verify.slice(vStart, vAfter);
console.log("--- VERIFY ---");
console.log("width:321.74%:", vBlock.includes("width:321.74%"));
console.log("left:-186.96%:", vBlock.includes("left:-186.96%"));
console.log("top:-2.23%:", vBlock.includes("top:-2.23%"));
console.log("height:auto:", vBlock.includes("height:auto"));
console.log("position:absolute (img):", vBlock.includes("img{position:absolute"));
console.log("object-fit:none:", vBlock.includes("object-fit:none"));
console.log("old object-fit:cover gone:", !vBlock.includes("object-fit:cover"));
console.log("old position:static gone:", !vBlock.includes("position:static"));
console.log("7:8 ratio kept:", vBlock.includes("aspect-ratio:7/8"));
console.log("border kept:", vBlock.includes("border:1.5px solid #B8924A"));
console.log("nameplate kept:", vBlock.includes("tmr-nameplate"));
console.log("image URL preserved:", vBlock.includes("078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp"));
console.log("Done");
