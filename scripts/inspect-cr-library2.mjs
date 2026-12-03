import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { idx = i; break; }
}
let htmlLine = '';
for (let j = idx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLine = lines[j]; break; }
}
const m = htmlLine.match(/^\s*html:\s*'(.*)',\s*$/);
const raw = m[1];
const decoded = raw.replace(/\\(.)/g, (mm, c) => {
  if (c === 'n') return '\n';
  if (c === 't') return '\t';
  if (c === '\\') return '\\';
  if (c === "'") return "'";
  if (c === '`') return '`';
  if (c === 'r') return '\r';
  return c;
});

// Find the Review Your Credit Report card href
const rIdx = decoded.indexOf('Review Your Credit Report');
console.log('=== Review card context ===');
console.log(decoded.slice(rIdx - 400, rIdx + 100));

// Find the cr-client-links section
const linksIdx = decoded.indexOf('cr-client-links');
console.log('\n=== cr-client-links context ===');
console.log(decoded.slice(linksIdx - 100, linksIdx + 300));

// Find the cr-client-band end
const bandEnd = decoded.indexOf('</section>', decoded.indexOf('id="credit-resource-library"'));
console.log('\n=== band end context ===');
console.log(decoded.slice(bandEnd - 200, bandEnd + 50));

// Check for any existing cr-analysis or cr-client-note styles
const markers = ['cr-client-note', 'cr-analysis', 'provider-note', '19.95'];
for (const mk of markers) {
  console.log(JSON.stringify(mk), '=>', decoded.indexOf(mk));
}