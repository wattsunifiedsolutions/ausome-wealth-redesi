import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const lines = src.split('\n');

// Find all html: lines and check which one has real newlines
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('html:')) {
    const hasRealNewline = lines[i].includes('\n');
    // Actually lines[i] is one line, so check if the string content (between ' and ',) has issues
    // The real issue: the line itself should be one physical line. If html: line spans multiple, that's the bug.
    // But since we split by \n, each element is one line. The issue is within the content.
    // Let's check: does the line start with html: ' and end with ',
    const m = lines[i].match(/^\s*html:\s*'(.*)',\s*$/);
    if (!m) {
      console.log(`Line ${i+1}: DOES NOT MATCH pattern. First 200 chars:`, lines[i].slice(0, 200));
      // Check for the key this belongs to
      for (let j = i - 1; j >= 0 && j > i - 10; j--) {
        if (lines[j].trim().startsWith('"') && lines[j].trim().endsWith(': {')) {
          console.log(`  key: ${lines[j].trim()}`);
          break;
        }
      }
    }
  }
}