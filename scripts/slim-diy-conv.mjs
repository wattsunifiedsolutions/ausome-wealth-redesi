import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const crStart = s.indexOf(key);
if (crStart === -1) throw new Error("credit-resources key not found");

// Find the end of the credit-resources entry (the closing }, on its own line)
const entryEnd = s.indexOf("\n  },", crStart);
if (entryEnd === -1) throw new Error("entry end not found");

// Work within the credit-resources html string only
const entry = s.slice(crStart, entryEnd);

// The last </style></main> in the html is the end of the final style block.
// Insert the scoped compact CSS right before that final </style>.
const marker = "</style></main>";
const lastStyleClose = entry.lastIndexOf(marker);
if (lastStyleClose === -1) throw new Error("final </style></main> not found");

const compactCss =
  "\n/* slim diy-easy + compact conv panel overrides */\n" +
  ".diy-easy-section{padding-top:30px}\n" +
  ".diy-easy-section .cr-client-steps{margin-top:12px;margin-bottom:12px}\n" +
  ".diy-easy-section .dra-conv-sec{max-width:960px;margin-top:16px;margin-bottom:20px}\n" +
  ".diy-easy-section .dra-conv-grid.dra-conv-two{min-height:0;padding:14px 20px}\n" +
  ".diy-easy-section .dra-conv-diy,.diy-easy-section .dra-conv-dfy{padding-block:4px}\n";

const newEntry = entry.slice(0, lastStyleClose) + compactCss + entry.slice(lastStyleClose);

s = s.slice(0, crStart) + newEntry + s.slice(entryEnd);
writeFileSync(file, s, "utf8");

// Verify
const out = readFileSync(file, "utf8");
const blk = out.slice(out.indexOf(key), out.indexOf("\n  },", out.indexOf(key)));
console.log("compact css present:", blk.includes("slim diy-easy"));
console.log("min-height:0 override:", blk.includes(".dra-conv-grid.dra-conv-two{min-height:0"));
console.log("padding-top:30px:", blk.includes(".diy-easy-section{padding-top:30px}"));
console.log("3 steps intact:", blk.includes("How Our DIY Program Works"));
console.log("diy link intact:", blk.includes('href="/credit-repair.html"'));
console.log("dfy link intact:", blk.includes('href="/full-service-credit-repair.html"'));
console.log("OR badge intact:", blk.includes("dra-conv-or-badge"));
console.log("done");