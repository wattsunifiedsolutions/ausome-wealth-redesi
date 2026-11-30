import fs from 'fs';

const cur = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const bak = fs.readFileSync('src/content/dra-pages.ts.bak', 'utf8');

// Extract page entries from bak: tax-mentorship, interior-review, credit-repair, full-service-credit-repair
// Each entry is:  "key": {\n    title: ...,\n    css: ...,\n    html: ...,\n  },
// Find the start of each key in bak
const keysToRestore = ['"tax-mentorship"', '"interior-review"', '"credit-repair"', '"full-service-credit-repair"'];

// In bak, these appear in order after credit-resources. Find the range from tax-mentorship to the closing };
const tmStart = bak.indexOf('  "tax-mentorship": {');
if (tmStart < 0) { console.error('no tax-mentorship in bak'); process.exit(1); }

// Find the closing }; of the pages object in bak (the very end)
const bakEnd = bak.lastIndexOf('};');
if (bakEnd < 0) { console.error('no }; in bak'); process.exit(1); }

// The entries run from tmStart to bakEnd
const entries = bak.slice(tmStart, bakEnd);
console.log('Entries length:', entries.length);
console.log('Entries start:', JSON.stringify(entries.slice(0, 80)));
console.log('Entries end:', JSON.stringify(entries.slice(-80)));

// In current file, find the closing }; 
const curEnd = cur.lastIndexOf('};');
if (curEnd < 0) { console.error('no }; in cur'); process.exit(1); }

// The current file ends with: ...css: "/styles.css",\n  },\n};
// We need to insert the entries before the final };
// Find the last },\n before };
const beforeEnd = cur.slice(0, curEnd);
// Insert entries (they already end with \n) right before };
const fixed = beforeEnd + entries + '};\n';

// Verify keys
const allKeys = [...fixed.matchAll(/^\s{2}(?:"([a-zA-Z0-9-]+)"|([a-zA-Z0-9-]+)):\s*\{/gm)].map(m => m[1] || m[2]);
console.log('All keys after restore:', JSON.stringify(allKeys));

fs.writeFileSync('src/content/dra-pages.ts', fixed);
console.log('Written. Size:', fixed.length);