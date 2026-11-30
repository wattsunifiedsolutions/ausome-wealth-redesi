import { readFileSync, writeFileSync } from "node:fs";
const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

const key = '"credit-resources": {';
const start = s.indexOf(key);
if (start === -1) throw new Error("credit-resources key not found");
const end = s.indexOf("\n  },", start);
if (end === -1) throw new Error("entry end not found");
const block = s.slice(start, end);

const htmlKey = "html: '";
const hki = block.indexOf(htmlKey);
if (hki === -1) throw new Error("html start not found");
const closeMark = "</main>'";
const hem = block.lastIndexOf(closeMark);
if (hem === -1) throw new Error("html end not found");

const prefix = block.slice(0, hki + htmlKey.length);
const suffix = block.slice(hem + closeMark.length);

const res = await fetch("https://ausome-wealth-redesi.vibepreview.app/credit-resources.html");
if (!res.ok) throw new Error("fetch failed " + res.status);
const page = await res.text();

const mStart = page.indexOf('<main id="main"');
if (mStart === -1) throw new Error("main not found in published page");
const mEnd = page.indexOf("</main>", mStart);
if (mEnd === -1) throw new Error("main end not found");
let mainHtml = page.slice(mStart, mEnd + "</main>".length);

const checks0 = {
  founder: mainHtml.includes("cr-founder"),
  diyTop: mainHtml.includes("dra-diy-band dra-diy-top"),
  diyBottom: mainHtml.includes("dra-diy-band dra-diy-bottom"),
  conv: mainHtml.includes("dra-conv-sec"),
  strip: mainHtml.includes("credit-pathways"),
  sectionsClosed: (mainHtml.match(/<section/g) || []).length === (mainHtml.match(/<\/section>/g) || []).length,
};
for (const [k, v] of Object.entries(checks0)) console.log((v ? "OK   " : "FAIL ") + k);
if (!Object.values(checks0).every(Boolean)) throw new Error("published HTML missing expected sections");

function encode(h) {
  let b = h;
  b = b.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  b = b.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return b;
}
const newBlock = prefix + encode(mainHtml) + suffix;
s = s.slice(0, start) + newBlock + s.slice(end);
writeFileSync(file, s, "utf8");

const out = readFileSync(file, "utf8");
const oStart = out.indexOf(key);
const oEnd = out.indexOf("\n  },", oStart);
const oblk = out.slice(oStart, oEnd);
const checks = {
  "founder present": oblk.includes("cr-founder"),
  "diy-top present": oblk.includes("dra-diy-band dra-diy-top"),
  "diy-bottom present": oblk.includes("dra-diy-band dra-diy-bottom"),
  "offer present": oblk.includes("dra-conv-sec"),
  "pathways present": oblk.includes("credit-pathways"),
  "hero present": oblk.includes("cr-client-hero"),
  "closing main": oblk.includes("</main>"),
  "no real newlines in value": !oblk.slice(oblk.indexOf("html: '"), oEnd).includes("\n</main>"),
};
let ok = true;
for (const [k, v] of Object.entries(checks)) { console.log((v ? "OK   " : "FAIL ") + k); if (!v) ok = false; }
console.log(ok ? "\nALL OK" : "\nSOME FAILED");
