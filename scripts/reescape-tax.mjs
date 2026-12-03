import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-tax-reescape.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');

// Find tax-services entry boundaries using the css pattern (robust)
const key = src.indexOf('"tax-services": {');
const htmlIdx = src.indexOf("html: '", key);
const cssPattern = 'css: "/styles.css"';
const cssIdx = src.indexOf(cssPattern, key);
// closing quote is the last ' before css line
let q = cssIdx;
while (q > htmlIdx && src[q] !== "'") q--;
const htmlStart = htmlIdx + 7;
const htmlEnd = q;
const raw = src.slice(htmlStart, htmlEnd);

// The raw string has over-escaped backslashes. Decode iteratively:
// First replace \\\\ -> \\ (over-escaped backslash), then standard escapes.
// But we must decode in the right order. The corruption is that \\ was written as \\\\.
// Proper decode: replace \\n -> \n, \\' -> ', \\" -> ", \\t -> \t, \\\\ -> \
// But with over-escaping, \\\\n means \\n (literal backslash-n) was written as \\\\n.
// Strategy: collapse \\\\ -> \\ first won't work. Let's decode by scanning char by char.
let html = '';
let i = 0;
while (i < raw.length) {
  if (raw[i] === '\\' && i + 1 < raw.length) {
    const next = raw[i + 1];
    if (next === 'n') { html += '\n'; i += 2; }
    else if (next === 't') { html += '\t'; i += 2; }
    else if (next === "'") { html += "'"; i += 2; }
    else if (next === '"') { html += '"'; i += 2; }
    else if (next === '\\') {
      // Could be \\\\ (over-escaped single backslash) or just \\ (escaped backslash)
      // Check if next-next is also backslash (\\\\ pattern = should be single \)
      if (i + 3 < raw.length && raw[i + 2] === '\\' && raw[i + 3] === '\\') {
        html += '\\'; i += 4;
      } else {
        html += '\\'; i += 2;
      }
    } else { html += raw[i]; i++; }
  } else { html += raw[i]; i++; }
}

// Verify decoded content
console.log('decoded len:', html.length);
console.log('main count:', (html.match(/<main[\s>]/g) || []).length);
console.log('main close:', (html.match(/<\/main>/g) || []).length);
console.log('footer close:', (html.match(/<\/footer>/g) || []).length);
console.log('tp-smarter:', html.includes('tp-smarter'));
console.log('OUR PROCESS:', html.includes('OUR PROCESS'));
console.log('Before you book:', html.includes('Before you book'));
console.log('Personal Tax Preparation:', html.includes('Personal Tax Preparation'));
console.log('price cards:', (html.match(/<button[^>]*class="[^"]*tp-price-card/g) || []).length);
console.log('faq items:', (html.match(/<details[^>]*class="[^"]*tp-faq-item/g) || []).length);
console.log('File and Follow Up:', html.includes('File and Follow Up'));
console.log('Join the 2027 VIP Waitlist:', html.includes('Join the 2027 VIP Waitlist'));

// Re-escape exactly once for a single-quoted TS string literal
const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');

const finalResult = src.slice(0, htmlStart) + escaped + src.slice(htmlEnd);
writeFileSync('src/content/dra-pages.ts', finalResult);

// Verify the written file
const verify = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKey = verify.indexOf('"tax-services": {');
const vHtmlIdx = verify.indexOf("html: '", vKey);
const vCssIdx = verify.indexOf(cssPattern, vKey);
let vq = vCssIdx;
while (vq > vHtmlIdx && verify[vq] !== "'") vq--;
const vRaw = verify.slice(vHtmlIdx + 7, vq);
// decode and check
let vHtml = vRaw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
console.log('\n=== VERIFY ===');
console.log('verify main count:', (vHtml.match(/<main[\s>]/g) || []).length);
console.log('verify main close:', (vHtml.match(/<\/main>/g) || []).length);
console.log('verify footer close:', (vHtml.match(/<\/footer>/g) || []).length);
console.log('verify has Thank You:', vHtml.includes('Thank You'));
console.log('verify price cards:', (vHtml.match(/<button[^>]*class="[^"]*tp-price-card/g) || []).length);
console.log('verify faq items:', (vHtml.match(/<details[^>]*class="[^"]*tp-faq-item/g) || []).length);
// Check route count
const routeCount = (verify.match(/^\s{2}"?[a-z0-9-]+"?:\s*\{/gm) || []).length;
console.log('route count:', routeCount);
// Check no real newlines in the string
console.log('real newline in raw:', /\n/.test(vRaw) ? 'YES (BAD)' : 'no (good)');
