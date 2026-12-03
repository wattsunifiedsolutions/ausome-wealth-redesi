import fs from 'fs';

const FILE = 'src/content/dra-pages.ts';
const orig = fs.readFileSync(FILE, 'utf8');

// checkpoint
fs.writeFileSync(FILE + '.checkpoint-analysis-link.bak', orig);

const lines = orig.split('\n');
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { idx = i; break; }
}
let htmlLineNo = -1;
let htmlLine = '';
for (let j = idx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLine = lines[j]; htmlLineNo = j; break; }
}

const m = htmlLine.match(/^(\s*html:\s*')(.*)(',\s*)$/);
if (!m) { console.log('NO MATCH'); process.exit(1); }
const [, prefix, raw, suffix] = m;

// decode TS string literal escapes
const decoded = raw.replace(/\\(.)/g, (_, c) => {
  if (c === 'n') return '\n';
  if (c === 't') return '\t';
  if (c === '\\') return '\\';
  if (c === "'") return "'";
  if (c === '`') return '`';
  if (c === 'r') return '\r';
  return c;
});

// --- Edit 1: retarget Review Your Credit Report card from #credit-resource-library to #credit-analysis ---
const oldHref = 'href="#credit-resource-library"';
if (!decoded.includes(oldHref)) { console.log('ERROR: review card href not found'); process.exit(1); }
let updated = decoded.replace(oldHref, 'href="#credit-analysis"');

// --- Edit 2: insert analysis link + disclosure inside library section, after Browse button, before FAQ links ---
const anchor = '<a class="cr-client-button" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a><div class="cr-client-links">';
if (!updated.includes(anchor)) { console.log('ERROR: library anchor not found'); process.exit(1); }

const analysisBlock = `<a class="cr-client-button" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a><div class="cr-analysis-group" id="credit-analysis"><a class="cr-analysis-link" href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener">Get a Free Credit Analysis</a><p class="cr-analysis-note">Opens MyFreeScoreNow enrollment. The provider lists a $19.95 monthly membership fee. Review its terms before enrolling.</p></div><div class="cr-client-links">`;

updated = updated.replace(anchor, analysisBlock);

// --- Edit 3: add scoped CSS for the analysis link + note, right after the .cr-client-links CSS ---
const cssAnchor = '.cr-client-links a{color:#f7e5c7;font-size:13px}';
if (!updated.includes(cssAnchor)) { console.log('ERROR: css anchor not found'); process.exit(1); }
const cssAddition = cssAnchor + `\n.cr-analysis-group{margin-top:18px;text-align:center}\n.cr-analysis-link{color:#d6b783;font-size:14px;text-decoration:underline;text-underline-offset:3px}\n.cr-analysis-link:hover{color:#e8d4a0}\n.cr-analysis-link:focus-visible{outline:2px solid #d6b783;outline-offset:4px;border-radius:2px}\n.cr-analysis-note{font-size:12px;margin:8px auto 0;max-width:54ch;color:#eef0f4;line-height:1.5}`;
updated = updated.replace(cssAnchor, cssAddition);

// serialize once
const encoded = JSON.stringify(updated).slice(1, -1); // strip outer quotes, keeps \\n \\\" etc
const newHtmlLine = prefix + encoded + suffix;

const newLines = [...lines];
newLines[htmlLineNo] = newHtmlLine;
const newSrc = newLines.join('\n');

fs.writeFileSync(FILE, newSrc);
console.log('DONE');

// verify
const verify = fs.readFileSync(FILE, 'utf8');
console.log('export const pages:', verify.includes('export const pages'));
const vlines = verify.split('\n');
let vidx = -1;
for (let i = 0; i < vlines.length; i++) { if (vlines[i].includes('"credit-resources"')) { vidx = i; break; } }
let vhtml = '';
for (let j = vidx + 1; j < vlines.length; j++) { if (vlines[j].includes('html:')) { vhtml = vlines[j]; break; } }
const vm = vhtml.match(/^\s*html:\s*'(.*)',\s*$/);
const vraw = vm[1];
const vdecoded = vraw.replace(/\\(.)/g, (_, c) => {
  if (c === 'n') return '\n'; if (c === 't') return '\t'; if (c === '\\') return '\\';
  if (c === "'") return "'"; if (c === '`') return '`'; if (c === 'r') return '\r'; return c;
});
console.log('credit-analysis id:', vdecoded.includes('id="credit-analysis"'));
console.log('Get a Free Credit Analysis:', vdecoded.includes('Get a Free Credit Analysis'));
console.log('19.95:', vdecoded.includes('$19.95'));
console.log('MyFreeScoreNow link:', vdecoded.includes('https://app.myfreescorenow.com/enroll/B02A8436'));
console.log('review card #credit-analysis:', vdecoded.includes('href="#credit-analysis"'));
console.log('old #credit-resource-library href:', vdecoded.includes('href="#credit-resource-library"'));
console.log('library id still present:', vdecoded.includes('id="credit-resource-library"'));
console.log('cr-analysis-link CSS:', vdecoded.includes('.cr-analysis-link'));
console.log('cr-analysis-note CSS:', vdecoded.includes('.cr-analysis-note'));
// check no double-escaping
console.log('no \\\\\\\\n:', !vdecoded.includes('\\\\n'));