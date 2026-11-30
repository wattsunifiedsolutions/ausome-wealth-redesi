import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

// Read the GitHub source
const gh = readFileSync("/tmp/gh-dra-pages.ts", "utf8");

// Extract the raw tax-waitlist html value from GitHub (preserving its original escaping)
const key = '"tax-waitlist": {';
const ks = gh.indexOf(key);
if (ks === -1) throw new Error("github tax-waitlist not found");
const htmlKey = "html: '";
const hs = gh.indexOf(htmlKey, ks);
if (hs === -1) throw new Error("github html key not found");
const valStart = hs + htmlKey.length;
const footerIdx = gh.lastIndexOf("</footer>", valStart + 20000);
if (footerIdx === -1) throw new Error("github footer not found");
const closeQuoteIdx = gh.indexOf("'", footerIdx + "</footer>".length);
if (closeQuoteIdx === -1) throw new Error("github closing quote not found");
const rawVal = gh.slice(valStart, closeQuoteIdx);

console.log("rawVal length:", rawVal.length);
console.log("bare single quotes:", (rawVal.match(/'/g) || []).length);
console.log("real newlines:", (rawVal.match(/\n/g) || []).length);

// The GitHub value uses `\"` escaping and `\'` for single quotes in CSS.
// Our file convention: plain `"` inside single-quoted strings.
// Convert: `\"` → `"`, but leave `\'` as-is (it's the escaped single quote that delimits the string).
// Actually `\'` in a single-quoted TS string IS the correct escape for a single quote.
// And `\"` in a single-quoted string is just `"` (the backslash is unnecessary but valid in JS... actually no,
// in JS `\"` in a single-quoted string is literally `"` — the backslash before " is just an ignored escape).
// But to be safe and clean, convert `\"` to `"`.

let val = rawVal.replace(/\\"/g, '"'); // \" → "
// Keep \' as-is (valid escape for single quote in single-quoted string)
// No real newlines to worry about (confirmed 0)

console.log("after convert - bare single quotes:", (val.match(/'/g) || []).length);
console.log("after convert - has \\\\:", val.includes('\\\\'));

// Now rebuild the full entry: 
//   "tax-waitlist": {
//     title: "...",
//     html: '<val>',
//     css: "/styles.css",
//   },
// Extract the title from github too
const titleMatch = gh.slice(ks).match(/title: "([^"]+)"/);
if (!titleMatch) throw new Error("github title not found");
const title = titleMatch[1];
console.log("title:", title);

const entry = `  "tax-waitlist": {
    title: "${title}",
    html: '${val}',
    css: "/styles.css",
  },`;

// Find current tax-waitlist entry in our file and replace it
const curKey = '  "tax-waitlist": {';
const curStart = s.indexOf(curKey);
if (curStart === -1) throw new Error("current tax-waitlist not found");
// Find the closing `  },` after curStart
const curClose = s.indexOf("\n  },", curStart);
if (curClose === -1) throw new Error("current tax-waitlist close not found");
const curEnd = curClose + "\n  },".length;

s = s.slice(0, curStart) + entry + s.slice(curEnd);
writeFileSync(file, s, "utf8");

// Verify
const out = readFileSync(file, "utf8");
const checks = {
  "tax-waitlist key": out.includes('"tax-waitlist": {'),
  "title": out.includes('title: "2027 VIP Tax Waitlist | Down Right Ausome Wealth"'),
  "submit action": out.includes("submit.jotform.com/submit/262826830689067"),
  "no \\\\\" escaping": !out.includes('\\"'),
  "html single line in value": !out.slice(out.indexOf('"tax-waitlist"'), out.indexOf('"thank-you"')).includes('\n</footer>'),
  "css styles.css": out.includes('css: "/styles.css"'),
  "thank-you still present": out.includes('"thank-you": {'),
  "tax-services still present": out.includes('"tax-services": {'),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");