import * as fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const key = '"tax-services": {';
const ki = src.indexOf(key);
const htmlStart = src.indexOf("html: '", ki);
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
  } else if (ch === "'") break;
  else { decoded += ch; i++; }
}

// Find all @media blocks
const mediaRegex = /@media\s*\([^)]+\)\s*\{[^@]*?\}/g;
const cleaned = decoded.replace(/\\'/g, "'");
let match;
let idx = 0;
while ((match = mediaRegex.exec(cleaned)) !== null) {
  idx++;
  const block = match[0];
  // Only show first 200 chars of each
  console.log(`\n=== @media block ${idx} (${block.slice(0,40).replace(/\n/g,' ')}...) ===`);
  console.log(block.slice(0, 600));
  if (block.length > 600) console.log(`... (${block.length} chars total)`);
}