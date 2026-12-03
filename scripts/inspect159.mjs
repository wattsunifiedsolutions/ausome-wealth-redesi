import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');

// Find credit-resources key
let keyIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources":')) { keyIdx = i; break; }
}
console.log('key at line', keyIdx + 1);

// Find html: after key
let htmlIdx = -1;
for (let i = keyIdx; i < lines.length; i++) {
  if (lines[i].includes('html:')) { htmlIdx = i; break; }
}
console.log('html: at line', htmlIdx + 1);

// Find the end of this entry: look for a line that is exactly "  }," or "  }" 
// OR a line starting with "    css:" — but the entry may not have css.
// Scan from htmlIdx forward for the entry terminator.
let endIdx = -1;
for (let i = htmlIdx + 1; i < lines.length; i++) {
  const t = lines[i];
  // entry close patterns
  if (/^\s{2}\},?\s*$/.test(t) || /^\s{4}css:/.test(t)) { endIdx = i; break; }
}
console.log('entry end at line', endIdx + 1, '=>', JSON.stringify(lines[endIdx]));

// Show lines around endIdx
for (let i = endIdx - 2; i <= endIdx + 2; i++) {
  console.log((i + 1) + ': ' + JSON.stringify((lines[i] || '').slice(0, 120)));
}

// The html string content is lines[htmlIdx] (after "html: '") through the line before endIdx
// but the closing quote ' is somewhere. Let's find the last ' before endIdx.
// Collect the raw text from html: ' to end of line before endIdx
const htmlStartLine = lines[htmlIdx];
const afterHtml = htmlStartLine.slice(htmlStartLine.indexOf("html: '") + 7); // after html: '
console.log('\nafterHtml starts with:', JSON.stringify(afterHtml.slice(0, 80)));
console.log('afterHtml ends with:', JSON.stringify(afterHtml.slice(-80)));

// The closing quote: look at the line just before endIdx
const beforeEnd = lines[endIdx - 1];
console.log('\nline before end:', JSON.stringify(beforeEnd.slice(-120)));
