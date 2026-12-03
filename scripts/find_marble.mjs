import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const idx = src.indexOf('marble-inlay');
console.log('first idx', idx);
// find the enclosing <style ...>...</style> block containing this idx
const start = src.lastIndexOf('<style', idx);
let end = src.indexOf('</style>', idx);
end = end === -1 ? -1 : end + '</style>'.length;
console.log('style block start', start, 'end', end);
console.log('--- block ---');
console.log(src.slice(start, end));
