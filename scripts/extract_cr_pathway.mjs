import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const lines = src.split('\n');
let idx = -1;
for (let i=0;i<lines.length;i++) { if (lines[i].includes('"credit-resources"')) { idx=i; break; } }
console.log('credit-resources at line', idx+1);
let htmlLine = '';
for (let j=idx+1;j<lines.length;j++) { if (lines[j].includes('html:')) { htmlLine=lines[j]; break; } }
let m = htmlLine.match(/^\s*html:\s*'(.*)',\s*$/);
if (!m) { console.log('NO MATCH, line starts:', htmlLine.slice(0,60)); process.exit(1); }
let raw = m[1];
let decoded = raw.replace(/\\(.)/g, (mm,c) => {
  if(c==='n') return '\n'; if(c==='t') return '\t'; if(c==='\\') return '\\';
  if(c==="'") return "'"; if(c==='"') return '"'; if(c==='`') return '`';
  if(c==='r') return '\r'; if(c==='/') return '/'; return c;
});
fs.writeFileSync('/tmp/cr_decoded.txt', decoded);
const markers = ['cr-hero-cinematic','cr-bottom-blue-strip','credit-pathways','cr-strip-grid','cr-strip-col','cr-hero-desk-img','<section class="cr-what"','<section class="dra-founder"','<section class="dra-diy-steps"','<section class="dra-credit-options"','<section class="cr-resource"','<section class="cr-client-band"','</main>'];
for (const mk of markers) { console.log(mk, decoded.indexOf(mk)); }
