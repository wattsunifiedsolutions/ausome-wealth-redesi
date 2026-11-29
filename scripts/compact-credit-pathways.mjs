import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

// Inside the JS string, newlines are literal backslash-n.
const N = "\\n";

const oldDesktop =
`#main.credit-services #credit-pathways{background:var(--client-ivory);padding:28px 0}${N}.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:18px;border:0;background:none}${N}.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;min-height:150px;padding:14px 9px;background:var(--client-navy);border:1px solid var(--client-gold);border-radius:6px;color:#fff}${N}.credit-services #credit-pathways .cr-strip-item:hover,.credit-services #credit-pathways .cr-strip-item:focus-visible{background:#1a3558}${N}.credit-services #credit-pathways .cr-strip-text strong,.credit-services #credit-pathways .cr-strip-text small{color:#fff}${N}.credit-services #credit-pathways .cr-icon-bg{display:none}${N}.credit-services .cr-client-title{text-align:center;color:var(--client-navy);font-size:clamp(32px,4vw,52px);margin:0 0 5px}${N}.cr-client-intro{text-align:center;margin:0}`;

const newDesktop =
`#main.credit-services #credit-pathways{background:var(--client-ivory);padding:16px 0}${N}.credit-services #credit-pathways .cr-client-title{text-align:center;color:var(--client-navy);font-size:clamp(32px,3vw,36px);line-height:1.1;margin:0 0 4px}${N}.credit-services #credit-pathways .cr-client-intro{text-align:center;margin:0 0 10px;font-size:14px}${N}.credit-services #credit-pathways .cr-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:10px;border:0;background:none}${N}.credit-services #credit-pathways .cr-strip-item{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;min-height:100px;padding:8px;background:var(--client-navy);border:1px solid var(--client-gold);border-radius:6px;color:#fff}${N}.credit-services #credit-pathways .cr-strip-item:hover,.credit-services #credit-pathways .cr-strip-item:focus-visible{background:#1a3558}${N}.credit-services #credit-pathways .cr-icon{width:26px;height:26px;flex:0 0 26px}${N}.credit-services #credit-pathways .cr-strip-text strong{font-size:17px;line-height:1.2}${N}.credit-services #credit-pathways .cr-strip-text small{font-size:12px;line-height:1.35}${N}.credit-services #credit-pathways .cr-strip-text strong,.credit-services #credit-pathways .cr-strip-text small{color:#fff}${N}.credit-services #credit-pathways .cr-icon-bg{display:none}`;

if (!s.includes(oldDesktop)) { console.error("desktop block not found"); process.exit(1); }
s = s.replace(oldDesktop, newDesktop);
console.log("desktop block replaced");

// Mobile block — the existing line uses real newlines (it is inside a multi-line media query in the string).
const oldMobile = `  .credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,minmax(0,1fr))}`;
const newMobile =
`  .credit-services #credit-pathways .cr-client-title{font-size:27px}\n  .credit-services #credit-pathways .cr-client-intro{font-size:13px;margin-bottom:8px}\n  .credit-services #credit-pathways .cr-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}\n  .credit-services #credit-pathways .cr-strip-item{min-height:100px;padding:8px;gap:5px}\n  .credit-services #credit-pathways .cr-icon{width:24px;height:24px;flex:0 0 24px}\n  .credit-services #credit-pathways .cr-strip-text strong{font-size:16px}\n  .credit-services #credit-pathways .cr-strip-text small{font-size:11.5px}`;

if (!s.includes(oldMobile)) { console.error("mobile line not found"); process.exit(1); }
s = s.replace(oldMobile, newMobile);
console.log("mobile block replaced");

writeFileSync(path, s);
console.log("written");
