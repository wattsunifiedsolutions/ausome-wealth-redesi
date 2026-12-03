import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');

// The credit-resources entry: line 157 (0-indexed 156) to line 501 (0-indexed 500)
// Line 159 (0-indexed 158) starts with: html: '<style>\n...
// The entry was supposed to be a single line but the multi-line insertion broke it.
// Let's find where the entry actually ends — look for the closing pattern.
// The entry should end with:    },
// followed by the next key "tax-mentorship" at line 502.

// Let's look at lines 495-505
for (let i = 494; i < 506 && i < lines.length; i++) {
  console.log((i+1) + ': ' + JSON.stringify((lines[i]||'').slice(0,160)));
}
