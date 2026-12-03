import * as fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

const key = '"tax-services": {';
const ki = src.indexOf(key);
if (ki < 0) { console.log('tax-services key not found'); process.exit(1); }

const htmlStart = src.indexOf("html: '", ki);
if (htmlStart < 0) { console.log('html literal not found'); process.exit(1); }

let i = htmlStart + 7;
let decoded = '';
while (i < src.length) {
  const ch = src[i];
  if (ch === '\\' && i + 1 < src.length) {
    const next = src[i+1];
    if (next === 'n') decoded += '\n';
    else if (next === 't') decoded += '\t';
    else if (next === "'") decoded += "'";
    else if (next === '\\') decoded += '\\';
    else decoded += next;
    i += 2;
  } else if (ch === "'") {
    break;
  } else {
    decoded += ch;
    i++;
  }
}

const mainIdx = decoded.indexOf('<main');
const mainEnd = decoded.indexOf('</main>');
const mainContent = mainEnd > 0 ? decoded.slice(mainIdx, mainEnd + 7) : decoded;

const sections = [...mainContent.matchAll(/<section[^>]*class="([^"]*)"[^>]*>/g)];
console.log('=== SECTIONS in tax-services main ===');
sections.forEach(m => console.log('  ' + m[1]));

const tpClasses = new Set();
for (const m of [...mainContent.matchAll(/class="([^"]*)"/g)]) {
  for (const c of m[1].split(/\s+/)) {
    if (c.startsWith('tp-')) tpClasses.add(c);
  }
}
console.log('\n=== tp- CLASSES ===');
console.log([...tpClasses].sort().join('\n'));

const mediaBlocks = [...mainContent.matchAll(/@media\s*\([^)]*\)/g)];
console.log('\n=== @media blocks in tax-services html ===');
if (mediaBlocks.length === 0) console.log('  none');
mediaBlocks.forEach(m => console.log('  ' + m[0]));

const afterMain = mainContent.slice(0, 600);
console.log('\n=== first 600 chars of main ===');
console.log(afterMain);