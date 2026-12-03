import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-pp-tick.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

const keyIdx = src.indexOf('"privacy-policy": {');
if (keyIdx === -1) { console.error('no privacy-policy key'); process.exit(1); }

// Find html: ` (backtick)
const htmlTag = 'html: `';
const htmlIdx = src.indexOf(htmlTag, keyIdx);
if (htmlIdx === -1) { console.error('no html backtick field'); process.exit(1); }
const htmlStart = htmlIdx + htmlTag.length;

// Find closing backtick: ` followed by , then css or },
const closeIdx = src.indexOf('`,', htmlStart);
if (closeIdx === -1) { console.error('no close backtick'); process.exit(1); }
const oldRaw = src.slice(htmlStart, closeIdx);

// oldRaw is a template literal body. Decode template escapes: \` -> `, \${ -> ${, \\ -> \
// Also handle any \n sequences (literal backslash-n) -> newline? In a template literal \n is newline.
// To be safe, convert to the actual string value: replace \` with `, \${ with ${, \\ with \, \n with newline, \t with tab
let html = oldRaw
  .replace(/\\`/g, '`')
  .replace(/\\\$\{/g, '${')
  .replace(/\\n/g, '\n')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');

// Re-escape as single-quoted TS string
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const newEntry = src.slice(0, htmlStart - 1) + "'" + escaped + src.slice(closeIdx);
// htmlStart-1 removes the backtick, replace with '
// Actually we replaced 'html: `' region. Let's rebuild properly:
// prefix = src.slice(0, htmlIdx) + "html: '"
// middle = escaped
// suffix = src.slice(closeIdx+1) -> skip the closing backtick, keep the ','
const prefix = src.slice(0, htmlIdx) + "html: '";
const suffix = src.slice(closeIdx + 1); // after the closing backtick, starts with ,
const result = prefix + escaped + suffix;

writeFileSync('src/content/dra-pages.ts', result);
console.log('DONE. oldRaw len:', oldRaw.length, 'html len:', html.length, 'file len:', result.length);
const verify = result.slice(prefix.length, prefix.length + escaped.length);
console.log('has real newline in region:', /\n/.test(verify));
console.log('route count:', (result.match(/^\s*"[a-z-]+":\s*\{/gm) || []).length);
// ensure no backticks remain as html delimiters
console.log('remaining html backtick:', /html: `/.test(result));
