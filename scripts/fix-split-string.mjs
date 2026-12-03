import fs from 'fs';

const file = 'src/content/dra-pages.ts';
const txt = fs.readFileSync(file, 'utf8');
const lines = txt.split('\n');

const l10 = lines[9];
const l11 = lines[10];

const SQ = String.fromCharCode(39);
const prefix = '    html: ' + SQ;
if (!l10.startsWith(prefix)) {
  console.error('line 10 wrong start:', JSON.stringify(l10.slice(0, 40)));
  process.exit(1);
}
if (!l11.endsWith(SQ + ',')) {
  console.error('line 11 wrong end:', JSON.stringify(l11.slice(-40)));
  process.exit(1);
}

// htmlPart1 = raw TS source chars of the string content (already escaped), ending "...22px}"
// htmlPart2 = raw TS source chars continuing, ending "...</footer>" (we strip the trailing ',)
const htmlPart1 = l10.slice(prefix.length);
const htmlPart2 = l11.slice(0, l11.length - 2);

// The split was a REAL newline. In the TS source that newline must be the two-char escape \n
// (backslash + n). Do NOT re-escape the existing source chars.
const newHtmlLine = '    html: ' + SQ + htmlPart1 + '\\n' + htmlPart2 + SQ + ',';

console.log('new line len:', newHtmlLine.length);
console.log('start:', JSON.stringify(newHtmlLine.slice(0, 60)));
console.log('end:', JSON.stringify(newHtmlLine.slice(-50)));

// sanity: count single quotes — there should be exactly 2 (open + close) plus escaped \'
const raw = newHtmlLine.slice(prefix.length, newHtmlLine.length - 2); // inner source
// count unescaped single quotes: scan skipping \\
let unesc = 0;
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === '\\') { i++; continue; }
  if (raw[i] === SQ) unesc++;
}
console.log('unescaped single quotes in inner content:', unesc, '(must be 0)');

fs.writeFileSync(file + '.checkpoint-fix2.bak', txt);
lines[9] = newHtmlLine;
lines.splice(10, 1);
fs.writeFileSync(file, lines.join('\n'));
console.log('DONE. line count:', lines.length);
