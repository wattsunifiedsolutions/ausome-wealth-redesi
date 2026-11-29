import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

// The credit-resources html string is single-quoted. Inside it, the conv-sec
// CSS introduced font-family with `\\'Noto Serif Display\\'` — that is a
// literal backslash followed by a single quote, which TERMINATES the JS string.
// The correct escape inside a single-quoted JS string is `\'` (one backslash).
// Fix: replace every `\\'` (two-backslash + quote) with `\'` (one-backslash + quote).
const before = s.length;
s = s.split("\\'").join("'");
const after = s.length;
console.log("replacements:", (before - after) / 1);

// Verify the credit-resources block still has the key markers
const crIdx = s.indexOf('"credit-resources"');
const crBlock = s.slice(crIdx, crIdx + 200000);
console.log("has dra-conv-sec:", crBlock.includes("dra-conv-sec"));
console.log("has dra-conv-card:", crBlock.includes("dra-conv-card"));
console.log("has step-head:", crBlock.includes("step-head"));
console.log("has cr-client-steps:", crBlock.includes("cr-client-steps"));
console.log("has \$77/Mo:", crBlock.includes("$77/Mo"));
console.log("has /credit-repair.html:", crBlock.includes("/credit-repair.html"));
console.log("has full-service-credit-repair.html:", crBlock.includes("full-service-credit-repair.html"));
console.log("has Noto Serif Display:", crBlock.includes("Noto Serif Display"));

writeFileSync(file, s, "utf8");
console.log("done");