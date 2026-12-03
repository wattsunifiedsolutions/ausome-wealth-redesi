import fs from 'fs';

const FILE = 'src/content/dra-pages.ts';
const orig = fs.readFileSync(FILE, 'utf8');
const lines = orig.split('\n');

// Find credit-resources html line
let idx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"credit-resources"')) { idx = i; break; }
}
let htmlLineNo = -1, htmlLine = '';
for (let j = idx + 1; j < lines.length; j++) {
  if (lines[j].includes('html:')) { htmlLine = lines[j]; htmlLineNo = j; break; }
}

const m = htmlLine.match(/^(\s*html:\s*')(.*)(',\s*)$/);
if (!m) { console.log('NO MATCH'); process.exit(1); }
const [, prefix, raw, suffix] = m;

// Work directly on the RAW escaped string, NOT decoded.
// The raw string uses \' for single quotes and \\ for backslashes.

// Edit 1: retarget Review Your Credit Report card from #credit-resource-library to #credit-analysis
const oldHref = 'href="#credit-resource-library"';
if (!raw.includes(oldHref)) { console.log('ERR: old href not found'); process.exit(1); }
let updated = raw.replace(oldHref, 'href="#credit-analysis"');

// Edit 2: insert analysis block after Browse button, before cr-client-links div
const anchor = '<a class="cr-client-button" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a><div class="cr-client-links">';
if (!updated.includes(anchor)) { console.log('ERR: anchor not found'); process.exit(1); }
const analysisBlock = '<a class="cr-client-button" href="/resources.html">Browse the DIY Library <span aria-hidden="true">&rarr;</span></a><div class="cr-analysis-group" id="credit-analysis"><a class="cr-analysis-link" href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener">Get a Free Credit Analysis</a><p class="cr-analysis-note">Opens MyFreeScoreNow enrollment. The provider lists a $19.95 monthly membership fee. Review its terms before enrolling.</p></div><div class="cr-client-links">';
updated = updated.replace(anchor, analysisBlock);

// Edit 3: add CSS - single line, no newlines needed since we're working on raw (which uses \n escapes)
const cssAnchor = '.cr-client-links a{color:#f7e5c7;font-size:13px}';
if (!updated.includes(cssAnchor)) { console.log('ERR: css anchor not found'); process.exit(1); }
const cssAdd = '.cr-client-links a{color:#f7e5c7;font-size:13px}.cr-analysis-group{margin-top:18px;text-align:center}.cr-analysis-link{color:#d6b783;font-size:14px;text-decoration:underline;text-underline-offset:3px}.cr-analysis-link:hover{color:#e8d4a0}.cr-analysis-link:focus-visible{outline:2px solid #d6b783;outline-offset:4px;border-radius:2px}.cr-analysis-note{font-size:12px;margin:8px auto 0;max-width:54ch;color:#eef0f4;line-height:1.5}';
updated = updated.replace(cssAnchor, cssAdd);

// No re-encoding needed - we worked on the raw string directly
const newHtmlLine = prefix + updated + suffix;
const newLines = [...lines];
newLines[htmlLineNo] = newHtmlLine;
fs.writeFileSync(FILE, newLines.join('\n'));

// verify
const v = fs.readFileSync(FILE, 'utf8');
console.log('export const pages:', v.includes('export const pages'));
console.log('credit-analysis id:', v.includes('id="credit-analysis"'));
console.log('Get a Free Credit Analysis:', v.includes('Get a Free Credit Analysis'));
console.log('19.95:', v.includes('$19.95'));
console.log('review card #credit-analysis:', v.includes('href="#credit-analysis"'));
console.log('old #credit-resource-library href:', v.includes('href="#credit-resource-library"'));
console.log('library id still:', v.includes('id="credit-resource-library"'));
console.log('cr-analysis-link CSS:', v.includes('.cr-analysis-link'));
// verify the line still matches the TS pattern
const vlines = v.split('\n');
let vidx = -1; for (let i = 0; i < vlines.length; i++) { if (vlines[i].includes('"credit-resources"')) { vidx = i; break; } }
let vh = ''; for (let j = vidx + 1; j < vlines.length; j++) { if (vlines[j].includes('html:')) { vh = vlines[j]; break; } }
const vm = vh.match(/^\s*html:\s*'(.*)',\s*$/);
console.log('credit-resources html line valid:', !!vm);