import fs from 'fs';
const f = 'src/content/dra-pages.ts';
let src = fs.readFileSync(f, 'utf8');

const targets = ['credit-repair','full-service-credit-repair','resources','tax-waitlist'];
const report = [];

for (const key of targets) {
  const patterns = [
    new RegExp(`(^|\\n)\\s*"${key.replace(/-/g,'\\-')}"\\s*:\\s*\\{`),
    new RegExp(`(^|\\n)\\s*${key.replace(/-/g,'\\-')}\\s*:\\s*\\{`)
  ];
  let m = null;
  for (const re of patterns) { m = src.match(re); if (m) break; }
  if (!m) { report.push(`${key}: NOT FOUND`); continue; }
  const start = m.index + m[0].length - 1;
  let depth = 0, i = start;
  for (; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') { depth--; if (depth === 0) break; }
  }
  const entryEnd = i + 1;
  let entry = src.slice(start, entryEnd);

  // Find the <header ...>...</header> block and remove it
  // Use a regex that finds <header ...> up to </header> (first occurrence)
  const headerRegex = /<header\b[^>]*>[\s\S]*?<\/header>/;
  const hm = entry.match(headerRegex);
  if (!hm) { report.push(`${key}: no <header> found`); continue; }

  // Verify it contains dra-header class
  const hasDraHeader = /class="[^"]*dra-header[^"]*"/.test(hm[0]) || /class=\\"[^\\]*dra-header[^\\]*\\"/.test(hm[0]);
  if (!hasDraHeader) { report.push(`${key}: <header> found but not dra-header, skipping`); continue; }

  const beforeCount = (entry.match(/<header\b[^>]*>/g) || []).length;
  // Remove the entire header block
  let newEntry = entry.replace(headerRegex, '');
  const afterCount = (newEntry.match(/<header\b[^>]*>/g) || []).length;

  // Rebuild src with the replacement
  src = src.slice(0, start) + newEntry + src.slice(entryEnd);
  report.push(`${key}: removed 1 header block (was ${beforeCount}, now ${afterCount} <header> tags); entry was ${entry.length} chars, now ${newEntry.length} chars`);
}

fs.writeFileSync(f, src);
console.log(report.join('\n'));