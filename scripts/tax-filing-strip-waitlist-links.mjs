// Point the four "What are you filing this year?" strip buttons at the waitlist
// subdomain. Scoped to the tp-filing-strip section only: the same
// /tax-request?service=... hrefs appear elsewhere on the page (compare cards,
// pricing) and must stay as they are.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = readFileSync(FILE, "utf8");

const START = '<section class="tp-filing-strip"';
const END = '</section><section id="smarter"';
const start = src.indexOf(START);
if (start < 0) throw new Error("filing strip start not found");
const end = src.indexOf(END, start);
if (end < 0) throw new Error("filing strip end not found");

const strip = src.slice(start, end);
const TARGET = "https://waitlist.downrightausomewealth.com/";
const map = {
  'href="/tax-request?service=personal"': `href="${TARGET}"`,
  'href="/tax-request?service=business"': `href="${TARGET}"`,
  'href="/tax-request?service=amended"': `href="${TARGET}"`,
  'href="/tax-request?service=not-sure"': `href="${TARGET}"`,
};

let next = strip;
let changed = 0;
for (const [from, to] of Object.entries(map)) {
  const count = next.split(from).length - 1;
  if (count !== 1) throw new Error(`expected exactly 1 ${from} in strip, found ${count}`);
  next = next.split(from).join(to);
  changed += count;
}

writeFileSync(FILE, src.slice(0, start) + next + src.slice(end));
console.log("rewrote", changed, "links in the filing strip");
