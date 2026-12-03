import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tm-nl.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// Locate the tax-mentorship entry
const keyIdx = src.indexOf('"tax-mentorship": {');
if (keyIdx === -1) { console.error('no tax-mentorship key'); process.exit(1); }

// Find html: ' start
const htmlTag = "html: '";
const htmlIdx = src.indexOf(htmlTag, keyIdx);
if (htmlIdx === -1) { console.error('no html field'); process.exit(1); }
const htmlStart = htmlIdx + htmlTag.length;

// Find the closing of this html string: a ' followed by , then css or },
// The entry has css BEFORE html: "tax-mentorship" has css: "/styles.css", then html: '...'
// Actually from inspection: title, css, html order. So after html string ends comes \n  },
// Find the closing quote: the string ends with ' followed by newline + spaces + },
// We need to find the unescaped ' that closes the string.
// Since the string has real newlines and escaped \' inside, we scan for a ' that is followed by ,\n  },
// Robust: find the pattern '\n  }, after tax-mentorship
const closePat = "',\n  },";
const closeIdx = src.indexOf(closePat, htmlStart);
if (closeIdx === -1) { console.error('no close pattern'); process.exit(1); }
const oldRaw = src.slice(htmlStart, closeIdx);

// The oldRaw contains real newlines AND escaped sequences. Decode everything to actual chars first:
// treat \n -> newline, \' -> ', \" -> ", \\ -> backslash, \t -> tab
// But real newlines are already newlines. So just unescape the escape sequences.
let html = oldRaw
  .replace(/\\n/g, '\n')
  .replace(/\\'/g, "'")
  .replace(/\\"/g, '"')
  .replace(/\\t/g, '\t')
  .replace(/\\\\/g, '\\');

// Now re-escape as a single-quoted TS string: escape ' and \ and newlines
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const newEntry = src.slice(0, htmlStart) + escaped + src.slice(closeIdx);
writeFileSync('src/content/dra-pages.ts', newEntry);
console.log('DONE. oldRaw len:', oldRaw.length, 'html len:', html.length, 'file len:', newEntry.length);
// verify no real newlines in the new html region
const verify = newEntry.slice(htmlStart, htmlStart + escaped.length);
console.log('has real newline in region:', /\n/.test(verify));
console.log('route count:', (newEntry.match(/^\s*"[a-z-]+":\s*\{/gm) || []).length);
