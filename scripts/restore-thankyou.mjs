import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");
const gh = readFileSync("/tmp/gh-dra-pages.ts", "utf8");

// 1. Extract the github thank-you entry verbatim (it uses plain " quoting already)
const tyKey = '"thank-you": {';
const tyStart = gh.indexOf(tyKey);
if (tyStart === -1) throw new Error("github thank-you not found");
const tyLineStart = gh.lastIndexOf("\n", tyStart) + 1;
const tyClose = gh.indexOf("\n  },", tyStart);
if (tyClose === -1) throw new Error("github thank-you close not found");
const tyBlock = gh.slice(tyLineStart, tyClose + 4); // include `  },`
console.log("github thank-you block lines:", tyBlock.split("\n").length);

// The github thank-you html uses plain " (no \" escaping) — verify
const tyHasEscapedQuotes = tyBlock.includes('\\"');
console.log("github thank-you has \\\" escaping:", tyHasEscapedQuotes);
// If it has \" escaping, unescape it
let tyEntry = tyBlock;
if (tyHasEscapedQuotes) {
  tyEntry = tyEntry.replace(/\\"/g, '"');
  // Keep \' as-is
}

// 2. Insert thank-you entry between tax-waitlist (ends with `  },`) and privacy-policy
// Current file: line 17 is `  },` (end of tax-waitlist), line 18 is `  "privacy-policy": {`
const privKey = '  "privacy-policy": {';
const privIdx = s.indexOf(privKey);
if (privIdx === -1) throw new Error("privacy-policy not found in current file");
const privLineStart = s.lastIndexOf("\n", privIdx) + 1;

s = s.slice(0, privLineStart) + tyEntry + "\n" + s.slice(privLineStart);
writeFileSync(file, s, "utf8");

// 3. Fix the \" escaping on the full-service-credit-repair line (line 131 originally)
let out = readFileSync(file, "utf8");
const fcrKey = '"full-service-credit-repair": {';
const fcrIdx = out.indexOf(fcrKey);
if (fcrIdx !== -1) {
  const fcrClose = out.indexOf("\n  },", fcrIdx);
  const fcrBlock = out.slice(fcrIdx, fcrClose + 4);
  if (fcrBlock.includes('\\"')) {
    const fixedBlock = fcrBlock.replace(/\\"/g, '"');
    out = out.slice(0, fcrIdx) + fixedBlock + out.slice(fcrClose + 4);
    writeFileSync(file, out, "utf8");
    console.log("fixed \" escaping in full-service-credit-repair");
  }
}

// Verify
const finalOut = readFileSync(file, "utf8");
const checks = {
  "thank-you present": finalOut.includes('"thank-you": {'),
  "tax-waitlist present": finalOut.includes('"tax-waitlist": {'),
  "tax-services present": finalOut.includes('"tax-services": {'),
  "privacy-policy present": finalOut.includes('"privacy-policy": {'),
  "no \\\" escaping remaining": !finalOut.includes('\\"'),
  "submit action": finalOut.includes("submit.jotform.com/submit/262826830689067"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");