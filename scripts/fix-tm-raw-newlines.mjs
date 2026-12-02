import fs from 'fs';
const path = 'src/content/dra-pages.ts';
let t = fs.readFileSync(path, 'utf8');
const entry = t.indexOf('"tax-mentorship": {');
if (entry === -1) { console.error('entry not found'); process.exit(1); }
const start = t.indexOf("html: '", entry);
// the html string ends at the first "',\n" that follows, before the next page key
const nextKey = t.indexOf('\n  "', start + 10);
const end = t.lastIndexOf("',", nextKey);
if (start === -1 || end === -1 || end < start) { console.error('bounds not found'); process.exit(1); }
const head = t.slice(0, start + "html: '".length);
const body = t.slice(start + "html: '".length, end);
const tail = t.slice(end);
const fixed = body.split('\n').join('\\n');
fs.writeFileSync(path, head + fixed + tail);
console.log('raw newlines escaped in tax-mentorship html:', body.split('\n').length - 1);
