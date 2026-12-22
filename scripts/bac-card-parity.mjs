import fs from "node:fs";
const FILE = "src/content/dra-pages.ts";
let s = fs.readFileSync(FILE, "utf8");
const before = s;

// 1) Card parity: white cards, 3px warm gold top border, soft ambient shadow.
const cardOld =
  "main#main.dc-editorial .dc-flow .dc-date,main#main.dc-editorial .dc-flow .dc-contact-band{background:#fffdf8;color:#0b192c;border:1px solid #e3d7c2;border-top:3px solid #b89b65;border-radius:8px;box-shadow:0 8px 23px #001b3d12;min-width:0;box-sizing:border-box;padding:clamp(18px,2.3vw,28px)}";
const cardNew =
  "main#main.dc-editorial .dc-flow .dc-date,main#main.dc-editorial .dc-flow .dc-contact-band{background:#ffffff;color:#0b192c;border:1px solid #e3d7c2;border-top:3px solid #c99a5c;border-radius:8px;box-shadow:0 10px 30px rgba(0,27,61,.07),0 2px 6px rgba(0,27,61,.04);min-width:0;box-sizing:border-box;padding:clamp(18px,2.3vw,28px)}";
if (!s.includes(cardOld)) throw new Error("card rule not found");
s = s.replace(cardOld, cardNew);

// 2) Calendar iframe height: fit the full month grid (no inner scrollbar).
const frameOld = "#main.dc-editorial iframe{display:block;width:100%;height:790px;border:0}";
const frameNew =
  "#main.dc-editorial iframe{display:block;width:100%;height:940px;min-height:940px;border:0}";
if (!s.includes(frameOld)) throw new Error("iframe rule not found");
s = s.replace(frameOld, frameNew);

const mobOld = "@media(max-width:650px){#main.dc-editorial iframe{height:950px}";
const mobNew = "@media(max-width:650px){#main.dc-editorial iframe{height:980px;min-height:980px}";
if (!s.includes(mobOld)) throw new Error("mobile iframe rule not found");
s = s.replace(mobOld, mobNew);

if (s === before) throw new Error("no changes");
fs.writeFileSync(FILE, s);
console.log("ok");
