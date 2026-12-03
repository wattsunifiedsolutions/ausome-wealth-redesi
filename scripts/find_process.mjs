import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
// find all @media(max-width:600px) or @media(max-width:760px) blocks mentioning tp-process
let i = 0;
const re = /@media\(max-width:(600|760)px\)/g;
let m;
while ((m = re.exec(src)) !== null) {
  const s = m.index;
  // find matching brace end
  let depth = 0, j = src.indexOf('{', s);
  let k = j;
  for (; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}') { depth--; if (depth === 0) break; }
  }
  const block = src.slice(s, k+1);
  if (block.includes('tp-process') || block.includes('tp-steps')) {
    console.log('=== block at', s, 'to', k+1, '===');
    console.log(block);
    console.log('=== end ===\n');
  }
}
