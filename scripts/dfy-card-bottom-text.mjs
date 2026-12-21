import fs from "fs";
const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const anchor = ".dfy-mock-proof-grid{grid-template-columns:1fr}}</style></main>";
const hits = s.split(anchor).length - 1;
if (hits !== 1) throw new Error("anchor count " + hits);

const css =
  "/* Prefer Done For You: card copy sits at the bottom of each card instead of leaving an empty gap. */" +
  ".dfy-mock-card{justify-content:flex-start!important}" +
  ".dfy-mock-card-desc{margin-top:auto!important;padding-top:clamp(8px,1vw,12px)!important}";

s = s.replace(anchor, ".dfy-mock-proof-grid{grid-template-columns:1fr}}" + css + "</style></main>");
fs.writeFileSync(p, s);
console.log("inserted", css.length);
