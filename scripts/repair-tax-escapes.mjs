import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tax-fix.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');
// line index 9 is tax-services html (line 10)
const L10 = lines[9];

// The raw content between html: ' and the final ',
const htmlIdx = L10.indexOf("html: '") + 7;
const endIdx = L10.lastIndexOf("',");
if (endIdx <= htmlIdx) { console.error('cannot find end'); process.exit(1); }
const raw = L10.slice(htmlIdx, endIdx);

// Decode the single-quoted TS string: handle \\, \', \", \n, \t, etc.
// We want the actual HTML string value.
function decodeTS(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && i + 1 < s.length) {
      const n = s[i + 1];
      if (n === 'n') { out += '\n'; i++; }
      else if (n === 't') { out += '\t'; i++; }
      else if (n === 'r') { out += '\r'; i++; }
      else if (n === '\\') { out += '\\'; i++; }
      else if (n === "'") { out += "'"; i++; }
      else if (n === '"') { out += '"'; i++; }
      else { out += s[i]; } // keep backslash, drop nothing
    } else {
      out += s[i];
    }
  }
  return out;
}

const html = decodeTS(raw);
console.log('decoded html len:', html.length);
// sanity: count real newlines
console.log('newlines in html:', (html.match(/\n/g) || []).length);
// sanity: ensure no unescaped single quotes issue (html can contain single quotes, that's fine - we re-escape)

// Re-encode as single-quoted TS string
function encodeTS(s) {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t')
    .replace(/\r/g, '\\r');
}
const encoded = encodeTS(html);

// Verify round-trip
const check = decodeTS(encoded);
console.log('roundtrip ok:', check === html);

const newL10 = L10.slice(0, htmlIdx) + encoded + L10.slice(endIdx);
lines[9] = newL10;
const result = lines.join('\n');
writeFileSync('src/content/dra-pages.ts', result);
console.log('DONE. file len:', result.length);
// verify no premature close: re-scan
const nl = result.split('\n')[9];
let i = nl.indexOf("html: '") + 7, esc = false, closedAt = -1;
for (; i < nl.length; i++) {
  if (esc) { esc = false; continue; }
  if (nl[i] === '\\') { esc = true; continue; }
  if (nl[i] === "'") { closedAt = i; break; }
}
console.log('closing quote now at col:', closedAt, 'expected near end:', nl.length - 2);
console.log('route count:', (result.match(/^\s*"[a-z-]+":\s*\{/gm) || []).length);
