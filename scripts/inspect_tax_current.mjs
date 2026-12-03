import { readFileSync } from 'fs';
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const keyIdx = src.indexOf('"tax-services": {');
const htmlIdx = src.indexOf("html: '", keyIdx);
const htmlStart = htmlIdx + 7;
const closeIdx = src.indexOf("',\n    css:", htmlStart);
const escaped = src.slice(htmlStart, closeIdx);
let html = escaped
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');
console.log("LEN:", html.length);
console.log("===0:2000===");
console.log(html.slice(0, 2000));
console.log("===SECTIONS===");
const secs = [...html.matchAll(/class="[^"]*tp-(?:smarter|audience|pricing|process|faq|vip|hero|strip|nav)[^"]*"/gi)].map(m=>m[0]);
secs.forEach(s => console.log(s));
console.log("===SECTION TAGS===");
const tags = [...html.matchAll(/<section[^>]*class="[^"]*"[^>]*>/gi)].map(m=>m[0]);
tags.forEach(t => console.log(t));