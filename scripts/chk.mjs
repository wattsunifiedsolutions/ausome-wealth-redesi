import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const lines = src.split('\n');
const l159 = lines[158];
console.log('line 159 length:', l159.length);
console.log('has real newline:', l159.includes('\n'));
const idx = l159.indexOf(':root');
console.log('chars before :root:', JSON.stringify(l159.slice(idx-6, idx)));
console.log('end 30 chars:', JSON.stringify(l159.slice(-30)));
// Check for double-escaped backslashes
const dbl = (l159.match(/\\\\\\/g) || []).length;
console.log('triple-backslash count:', dbl);
