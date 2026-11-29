import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

// The mobile block I inserted contains REAL newlines; the surrounding CSS string
// uses backslash-n escapes. Replace my real-newline block with the escaped form.
const realNewlineBlock =
`  .credit-services #credit-pathways .cr-client-title{font-size:27px}
  .credit-services #credit-pathways .cr-client-intro{font-size:13px;margin-bottom:8px}
  .credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
  .credit-services #credit-pathways .cr-strip-item{min-height:100px;padding:8px;gap:5px}
  .credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}
  .credit-services #credit-pathways .cr-strip-text strong{font-size:16px}
  .credit-services #credit-pathways .cr-strip-text small{font-size:11.5px}`;

const N = "\\n";
const escapedBlock =
`  .credit-services #credit-pathways .cr-client-title{font-size:27px}${N}  .credit-services #credit-pathways .cr-client-intro{font-size:13px;margin-bottom:8px}${N}  .credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}${N}  .credit-services #credit-pathways .cr-strip-item{min-height:100px;padding:8px;gap:5px}${N}  .credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}${N}  .credit-services #credit-pathways .cr-strip-text strong{font-size:16px}${N}  .credit-services #credit-pathways .cr-strip-text small{font-size:11.5px}`;

if (!s.includes(realNewlineBlock)) {
  console.error("real-newline mobile block not found");
  process.exit(1);
}
s = s.replace(realNewlineBlock, escapedBlock);
writeFileSync(path, s);
console.log("converted mobile block newlines to escape sequences");
