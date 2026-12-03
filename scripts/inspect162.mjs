import fs from 'fs';

const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');
const lines = src.split('\n');

// Credit-resources entry: lines 157-501 (1-indexed), i.e. indices 156-500
// Line 158 (idx 157): title: "..."
// Line 159 (idx 158): html: '<style>\n...  <-- START of html value (after html: ')
// Line 500 (idx 499): css: "/styles.css",
// Line 501 (idx 500): },

// The html value is broken across lines 159-499. We need to reconstruct it.
// The intended html starts right after "html: '" on line 159.
// It should end with a closing "'" before the css: line.

// Step 1: Extract the raw text content (what the html value SHOULD be).
// The first line (159) has: html: '<content...
// We take everything after "html: '" 
// Then lines 160-498 are raw (they have real newlines that should be \n)
// Line 499 has the last content before css:

// Actually, the cleanest approach: reconstruct the intended HTML by:
// - Taking line 159 content after "html: '"
// - Joining lines 160-498 with \n (these are the broken multi-line parts)
// - The last line 499 starts the cr-client-band section

// But wait — line 159 already has \n escapes in it (the original single-line part).
// Lines 160+ are REAL newlines that got inserted.

// Let me think differently. The ORIGINAL html (before the break) was a single line
// with \n escapes. The multi-line insertion replaced part of it.
// 
// The current state: line 159 has the original prefix (with \n escapes) up to
// "...<style>  .dra-founder {" then REAL newline, then lines 160-498 are the
// multi-line CSS/HTML, then line 499 has the tail (cr-client-band etc).
//
// The problem: real newlines in a single-quoted TS string are invalid.
//
// Fix: Re-serialize the entire html value as a single line with \n escapes.

// Extract the full intended content:
// From line 159: everything after "html: '"
const line159 = lines[158]; // 0-indexed
const htmlPrefix = "html: '";
const hpIdx = line159.indexOf(htmlPrefix);
const firstPart = line159.slice(hpIdx + htmlPrefix.length); // content after html: '

// Lines 160-498 (0-indexed 159-497) are the middle multi-line content
const middleLines = lines.slice(159, 498); // 0-indexed 159 to 497

// Line 499 (0-indexed 498) — check if it has the closing quote
const line499 = lines[498];
// Line 500 (0-indexed 499): css: "/styles.css",

// The html value content = firstPart + "\n" + middleLines.join("\n") + "\n" + (line499 up to closing quote)
// But we need to find where the closing ' is. 

// Actually, looking at line 499: it starts with "<section class=\"cr-client-band\"..."
// and line 500 is "css: ..." — so the closing quote ' must be at the end of line 499
// OR line 499 IS the last html line and the ' is missing (broken).

// Let me check the end of line 499
console.log('line 499 full length:', line499.length);
console.log('line 499 last 200 chars:', JSON.stringify(line499.slice(-200)));
