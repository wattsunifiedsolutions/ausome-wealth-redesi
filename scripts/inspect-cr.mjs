import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const lines = src.split('\n');
console.log('total lines:', lines.length);
// Line 159 (index 158) starts with: html: '
// Find where the html string is supposed to end - look for the closing pattern
// The credit-resources entry should end with: '\n    css: "/styles.css",\n  },
// Search from line 159 onward for the css: line
for (let i=158;i<lines.length;i++){
  if (lines[i].match(/^\s*css:\s*"/)) { console.log('css: at line', i+1, ':', JSON.stringify(lines[i].slice(0,60))); break; }
}
// Also find the next entry key after credit-resources
for (let i=159;i<lines.length;i++){
  if (lines[i].match(/^\s*"[a-z]/)) { console.log('next entry key at line', i+1, ':', JSON.stringify(lines[i].slice(0,60))); break; }
}
// Show lines 158-162
for (let i=157;i<Math.min(164,lines.length);i++){
  console.log(i+1, JSON.stringify(lines[i].slice(0,80)) + (lines[i].length>80?'...['+lines[i].length+']':''));
}
