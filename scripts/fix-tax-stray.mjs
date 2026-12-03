import fs from 'fs';
const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');
fs.writeFileSync(f + '.checkpoint-tax-stray.bak', src);

const lines = src.split('\n');
const l10 = lines[9]; // tax-services html line

// Verify it starts with html: '
if (!l10.startsWith("    html: '")) { console.error('line 10 unexpected start'); process.exit(1); }

// The tax page content ends at the footer-compact </footer>
const fcStart = l10.indexOf('footer-compact');
if (fcStart === -1) { console.error('no footer-compact'); process.exit(1); }
const fcEnd = l10.indexOf('</footer>', fcStart);
if (fcEnd === -1) { console.error('no footer end'); process.exit(1); }

const taxEnd = fcEnd + '</footer>'.length;
console.log('tax content ends at', taxEnd, 'total line len', l10.length);

// Verify what's after is stray (should start with \')
const after = l10.slice(taxEnd, taxEnd + 10);
console.log('after cut:', JSON.stringify(after));
if (!after.startsWith("\\'")) { console.error('unexpected content after cut'); process.exit(1); }

// Build the corrected line: prefix + tax content + ',
const prefix = "    html: '";
const newLine = prefix + l10.slice(prefix.length, taxEnd) + "',";
console.log('new line len:', newLine.length);

// Add VIP-style nav arcs CSS before <main>
const navArcsCSS = '<style>header.dra-header.dra-unified-nav{position:relative}header.dra-header.dra-unified-nav::before{content:"";position:absolute;top:0;left:0;width:88px;height:3px;pointer-events:none;background:repeating-linear-gradient(90deg,#d6b783 0 14px,transparent 14px 28px);opacity:.45;z-index:1}header.dra-header.dra-unified-nav::after{content:"";position:absolute;top:0;right:0;width:88px;height:3px;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 14px,#d6b783 14px 28px);opacity:.45;z-index:1}@media(max-width:780px){header.dra-header.dra-unified-nav::before,header.dra-header.dra-unified-nav::after{display:none}}</style>';

const mainIdx = newLine.indexOf('<main id="main"');
if (mainIdx === -1) { console.error('no main found'); process.exit(1); }
const finalLine = newLine.slice(0, mainIdx) + navArcsCSS + '\\n' + newLine.slice(mainIdx);

lines[9] = finalLine;
fs.writeFileSync(f, lines.join('\n'), 'utf8');

// Verify
const verify = fs.readFileSync(f, 'utf8').split('\n');
console.log('line count:', verify.length);
console.log('line 10 len:', verify[9].length);
console.log('line 11:', verify[10]);
console.log('line 12:', verify[11]);
console.log('line 13:', verify[12]);
console.log('DONE');