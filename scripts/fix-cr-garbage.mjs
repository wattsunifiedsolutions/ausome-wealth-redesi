import fs from 'fs';
let s = fs.readFileSync('src/content/dra-pages.ts', 'utf8');

const crIdx = s.indexOf('"credit-resources"');
if (crIdx < 0) { console.error('no credit-resources'); process.exit(1); }

// Find the premature close: </style></main>" followed by 'Raleway
const endMarker = "</style></main>\"'Raleway";
const endPos = s.indexOf(endMarker, crIdx);
if (endPos < 0) { console.error('end marker not found'); process.exit(1); }

const keepUntil = endPos + '</style></main>'.length; // keep through </main>

// Find the footer start: <footer class=\"footer-compact\"
const footerMarker = '<footer class=\\"footer-compact\\"';
const footerPos = s.indexOf(footerMarker, endPos);
if (footerPos < 0) { console.error('footer not found'); process.exit(1); }

const garbage = s.slice(keepUntil, footerPos);
console.log('Garbage length:', garbage.length);
console.log('Garbage starts:', JSON.stringify(garbage.slice(0, 80)));
console.log('Garbage ends:', JSON.stringify(garbage.slice(-80)));

// Replacement: escaped newline to connect </main> to <footer
const replacement = '\\n';

const before = s.slice(0, keepUntil);
const after = s.slice(footerPos);
const fixed = before + replacement + after;

// Verify single quotes in the credit-resources block
const fixedCrStart = fixed.indexOf('"credit-resources"');
const fixedRepairIdx = fixed.indexOf('"credit-repair":', fixedCrStart);
const fixedCrBlock = fixed.slice(fixedCrStart, fixedRepairIdx);
const sqCount = (fixedCrBlock.match(/'/g) || []).length;
console.log('Single quotes in fixed credit-resources block:', sqCount);

// Check the block ends correctly
console.log('Tail of fixed credit block:', JSON.stringify(fixedCrBlock.slice(-120)));

fs.writeFileSync('src/content/dra-pages.ts', fixed);
console.log('File written. Size:', fixed.length);