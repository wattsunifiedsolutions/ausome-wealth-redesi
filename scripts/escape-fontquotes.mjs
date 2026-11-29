import { readFileSync, writeFileSync } from "node:fs";

const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

// The credit-resources html string is single-quoted. Any bare single quote
// inside it terminates the string. The font-family declarations I added
// use bare 'Noto Serif Display' etc. Escape them: ' -> \'
// Only within the credit-resources block.
const key = '"credit-resources": {';
const crStart = s.indexOf(key);
const crEnd = s.indexOf("\n  },", crStart);
let b = s.slice(crStart, crEnd);

// Replace bare ' in font-family declarations: 'Font Name' -> \'Font Name\'
// Pattern: font-family:' followed by name'
b = b.replace(/font-family:'([^']+)'/g, (m, name) => {
  return "font-family:\\'" + name + "\\'";
});

// Also check for content:"" which should be content:\"\" in the TS string
// (escaped double quotes for the single-quoted TS string)
// Actually content:"" is fine in a single-quoted string - double quotes
// don't need escaping. But let me check if there's content:"" or content:\"\" 
// The issue might be something else. Let me just check the known problem:
// bare single quotes anywhere in the block.
// Count remaining bare single quotes that aren't the string delimiters
// The html string starts with html: ' and ends with ',
// Everything between should have no bare single quotes.

const out = s.slice(0, crStart) + b + s.slice(crEnd);
writeFileSync(path, out, "utf8");

// Verify - try to require the module
console.log("checking for bare single quotes in font-family...");
const after = readFileSync(path, "utf8");
const ab = after.slice(after.indexOf(key));
const bare = ab.match(/font-family:'[^']*'/g);
console.log("remaining bare font-family quotes:", bare ? bare.length : 0);
console.log("has \\'Noto:", ab.includes("\\'Noto Serif Display\\'"));
console.log("done");