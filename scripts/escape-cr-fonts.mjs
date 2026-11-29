import { readFileSync, writeFileSync } from "node:fs";

const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const cr = s.indexOf('"credit-resources": {');
const end = s.indexOf("\n  },", cr);
const before = s.slice(0, cr);
const block = s.slice(cr, end);
const after = s.slice(end);

// Escape bare single quotes in font-family:'...' -> font-family:\'...\'
const SQ = String.fromCharCode(39); // single quote
const BS = String.fromCharCode(92); // backslash
let fixed = block;
const re = new RegExp("font-family:" + SQ + "([^" + SQ + "]+)" + SQ, "g");
fixed = fixed.replace(re, "font-family:" + BS + SQ + "$1" + BS + SQ);

console.log("changed:", block !== fixed);
s = before + fixed + after;
writeFileSync(path, s, "utf8");

const v = readFileSync(path, "utf8").slice(v ? 0 : 0, s.indexOf('"credit-resources": {') + 100000);
const ab = readFileSync(path, "utf8").slice(readFileSync(path, "utf8").indexOf('"credit-resources": {'));
console.log("has font-family\\':", ab.includes("font-family:" + BS + SQ + "Noto"));
console.log("has bare font-family':", new RegExp("font-family:" + SQ).test(ab));
console.log("has step-head:", ab.includes("step-head"));
console.log("has $77/Mo:", ab.includes("$77/Mo"));
console.log("has dra-conv-card{:", ab.includes("dra-conv-card{"));
console.log("has gauge-col:", ab.includes("gauge-col"));
console.log("done");