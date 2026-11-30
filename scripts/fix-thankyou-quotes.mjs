import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

// Find the thank-you entry's html value and fix any bare single quotes to \'
const tyKey = '"thank-you": {';
const tyStart = s.indexOf(tyKey);
if (tyStart === -1) throw new Error("thank-you not found");
const htmlKey = "html: '";
const hs = s.indexOf(htmlKey, tyStart);
if (hs === -1) throw new Error("thank-you html not found");
const valStart = hs + htmlKey.length;
// Find closing: the ' before the ,\n    css:
const cssKey = "',\n    css:";
const closeIdx = s.indexOf(cssKey, valStart);
if (closeIdx === -1) throw new Error("thank-you html close not found");
let val = s.slice(valStart, closeIdx);
console.log("thank-you html val length:", val.length);
console.log("bare single quotes:", (val.match(/'/g) || []).length);
console.log("escaped single quotes:", (val.match(/\\'/g) || []).length);

// Show context around bare single quotes
const bare = [];
let i = 0;
while ((i = val.indexOf("'", i)) !== -1) {
  // check if preceded by backslash
  if (i > 0 && val[i-1] === "\\") { i++; continue; }
  bare.push(i);
  i++;
}
console.log("bare single quote positions:", bare.slice(0, 10));
for (const p of bare.slice(0, 5)) {
  console.log("  at", p, ":", JSON.stringify(val.slice(Math.max(0, p-20), p+20)));
}

// Replace bare ' with \' — but we need to be careful: existing \' should stay as \'
// Strategy: replace any ' NOT preceded by \ with \'
val = val.replace(/([^\\])'/g, "$1\\'");
// Also handle leading ' (at start)
if (val.startsWith("'")) val = "\\'" + val.slice(1);

s = s.slice(0, valStart) + val + s.slice(closeIdx);
writeFileSync(file, s, "utf8");

// Verify
const out = readFileSync(file, "utf8");
const tyBlock = out.slice(out.indexOf(tyKey), out.indexOf(tyKey) + 10000);
const checks = {
  "thank-you present": out.includes(tyKey),
  "no bare single quotes in ty html": (() => {
    const hs2 = out.indexOf(htmlKey, out.indexOf(tyKey));
    const vs2 = hs2 + htmlKey.length;
    const ce2 = out.indexOf(cssKey, vs2);
    const v2 = out.slice(vs2, ce2);
    // bare = ' not preceded by \
    let bare2 = 0;
    for (let k = 0; k < v2.length; k++) {
      if (v2[k] === "'" && (k === 0 || v2[k-1] !== "\\")) bare2++;
    }
    return bare2 === 0;
  })(),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }

// Now test module load
try {
  const m = require("./src/content/dra-pages.ts");
  console.log("MODULE OK:", Object.keys(m.pages).length, "pages");
  console.log("has thank-you:", !!m.pages["thank-you"]);
  console.log("has tax-waitlist:", !!m.pages["tax-waitlist"]);
} catch (e) {
  console.log("MODULE ERROR:", e.message.slice(0, 120));
}
console.log(ok ? "\nALL OK" : "\nSOME FAILED");