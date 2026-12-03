import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { idx = i; break; }
}
let htmlLine = '';
let htmlLineNo = -1;
for (let j = idx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLine = lines[j]; htmlLineNo = j; break; }
}
console.log('htmlLineNo:', htmlLineNo);
console.log('line length:', htmlLine.length);
// Check for unescaped single quotes (which would break the TS string)
// The string is delimited by single quotes. Any unescaped ' ends it.
const raw = htmlLine;
// Find the position of the analysis block in the raw line
const pos = raw.indexOf('cr-analysis');
console.log('cr-analysis pos in raw:', pos);
console.log('raw around cr-analysis:', JSON.stringify(raw.slice(pos - 80, pos + 200)));

// Check: does the line start with html: ' and end with ',
const m = raw.match(/^\s*html:\s*'(.*)',\s*$/);
if (!m) {
  console.log('LINE DOES NOT MATCH expected pattern');
  // Find where the string might be broken
  // Look for unescaped single quotes
  const contentStart = raw.indexOf("'") + 1;
  let i = contentStart;
  let escaped = false;
  let brokenAt = -1;
  while (i < raw.length) {
    const ch = raw[i];
    if (escaped) { escaped = false; i++; continue; }
    if (ch === '\\') { escaped = true; i++; continue; }
    if (ch === "'") {
      // Check if this is the end or an unescaped quote
      const rest = raw.slice(i);
      if (rest.match(/^',\s*$/)) {
        // This is the real end
        console.log('String ends at', i, 'rest:', JSON.stringify(rest));
        break;
      }
      // Unescaped single quote!
      console.log('UNESCAPED QUOTE at', i, 'context:', JSON.stringify(raw.slice(Math.max(0,i-30), i+30)));
      brokenAt = i;
      break;
    }
    i++;
  }
  if (brokenAt >= 0) {
    console.log('First broken at:', brokenAt);
  }
} else {
  console.log('Line matches expected pattern, length of content:', m[1].length);
  // Check the decoded content for issues
  const decoded = m[1].replace(/\\(.)/g, (_, c) => {
    if (c === 'n') return '\n';
    if (c === 't') return '\t';
    if (c === '\\') return '\\';
    if (c === "'") return "'";
    if (c === '`') return '`';
    if (c === 'r') return '\r';
    return c;
  });
  const ap = decoded.indexOf('cr-analysis');
  console.log('decoded cr-analysis context:', decoded.slice(ap - 80, ap + 300));
}