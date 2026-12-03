import fs from 'fs';
const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');
const lines = src.split('\n');

// Current state: line 159 (idx 158) is a single line with double-escaped content
// It starts with: "    html: '<style>\\n:root{..." (where \\n is literal backslash-backslash-n in file)
// and ends with: "...footer>\\\\','," (extra backslash before closing quote)
//
// The problem: the original valid part (line 159 before the break) had \n escapes (backslash-n)
// which represent newlines. Lines 160-499 had REAL newlines.
// My script escaped backslashes, turning \n into \\n (double-escaped).
//
// Fix: extract the current line 159 content, un-escape the double-escaping,
// then re-escape properly.
//
// Current line 159: html: '<content>'
// where <content> has \\n (should be \n) and \\' (should be ')

const l159 = lines[158];
const prefix = "    html: '";
const htmlStart = l159.indexOf(prefix);
const contentWithQuote = l159.slice(htmlStart + prefix.length);
// Remove trailing ','
let content = contentWithQuote;
if (content.endsWith("',")) content = content.slice(0, -2);
else if (content.endsWith(",")) content = content.slice(0, -1);

// Now content has double-escaped sequences:
// \\n (in file: backslash-backslash-n) should be \n (backslash-n)
// \\' (in file: backslash-backslash-quote) should be \' (backslash-quote)
// \\\\ (in file: 4 backslashes) should be \\ (2 backslashes)

// The double-escaping happened because:
// 1. Original \n (2 chars: \, n) in the valid part was treated as literal text
// 2. My script did .replace(/\\/g, '\\\\') turning \ into \\ 
//    so \n became \\n (3 chars: \, \, n) - WRONG
// 3. Real newlines were converted to \n via .replace(/\n/g, '\\n') - CORRECT
// 4. Single quotes were escaped: ' -> \' - CORRECT
//    but then backslash-escaping turned \' into \\' - WRONG

// To undo: replace \\\\ -> \\, then \\n -> \n, then \\' -> '
// But careful: \\n in the file is 3 chars (\, \, n). We want \n (2 chars: \, n)
// And \\' in the file is 3 chars (\, \, '). We want \' (2 chars: \, ')
// And \\\\ in the file is 4 chars. We want \\ (2 chars)

// Actually the cleanest fix: the content represents HTML where:
// - \\n should be a newline character
// - \\' should be a single quote character  
// - \\\\ should be a backslash character
// 
// So let's decode the double-escaping:
content = content
  .replace(/\\\\n/g, '\n')    // \\n -> real newline
  .replace(/\\\\'/g, "'")    // \\' -> real single quote
  .replace(/\\\\\\\\/g, '\\\\'); // \\\\ -> \\ (backslash)

// Now content has real newlines and real single quotes (the actual HTML)
// Re-escape for single-quoted TS string:
let escaped = content
  .replace(/\\/g, '\\\\')    // \ -> \\
  .replace(/'/g, "\\'")       // ' -> \'
  .replace(/\n/g, '\\n')      // newline -> \n
  .replace(/\r/g, '\\r');     // CR -> \r

const newLine = "    html: '" + escaped + "',";
const newLines = [...lines.slice(0, 158), newLine, ...lines.slice(159)];
fs.writeFileSync(f, newLines.join('\n'));

console.log('fixed. new line 159 length:', newLine.length);
console.log('starts:', JSON.stringify(newLine.slice(0, 50)));
console.log('ends:', JSON.stringify(newLine.slice(-50)));
console.log('total lines:', newLines.length);
