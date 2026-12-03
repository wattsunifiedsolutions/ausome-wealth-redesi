import { readFileSync, writeFileSync, copyFileSync } from 'fs';
copyFileSync('src/content/dra-pages.ts', 'src/content/dra-pages.ts.checkpoint-hero-p.bak');
const src = readFileSync('src/content/dra-pages.ts', 'utf8');
const key = src.indexOf('"credit-resources": {');
const htmlIdx = src.indexOf("html: '", key);
let p = htmlIdx + 7, esc = false;
while (p < src.length) {
  const c = src[p];
  if (esc) { esc = false; p++; continue; }
  if (c === '\\') { esc = true; p++; continue; }
  if (c === "'") break;
  p++;
}
const htmlStart = htmlIdx + 7;
const htmlEnd = p;
const raw = src.slice(htmlStart, htmlEnd);
let html = raw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');

const oldP = '<p>Explore credit restoration, DIY tools, and<br class="cr-desk-br">resources to help you prepare for what\'s next.</p>';
if (!html.includes(oldP)) { console.error('PARAGRAPH NOT FOUND'); process.exit(1); }
html = html.replace(oldP, '');

const escaped = html
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\n/g, '\\n')
  .replace(/\t/g, '\\t');
writeFileSync('src/content/dra-pages.ts', src.slice(0, htmlStart) + escaped + src.slice(htmlEnd));

// Verify
const v = readFileSync('src/content/dra-pages.ts', 'utf8');
const vKey = v.indexOf('"credit-resources": {');
const vHtmlIdx = v.indexOf("html: '", vKey);
let vp = vHtmlIdx + 7, vesc = false;
while (vp < v.length) {
  const c = v[vp];
  if (vesc) { vesc = false; vp++; continue; }
  if (c === '\\') { vesc = true; vp++; continue; }
  if (c === "'") break;
  vp++;
}
const vRaw = v.slice(vHtmlIdx + 7, vp);
let vHtml = vRaw.replace(/\\n/g, '\n').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
console.log('paragraph gone:', !vHtml.includes('Explore credit restoration'));
console.log('real newline in raw:', /\n/.test(vRaw) ? 'YES BAD' : 'no good');
console.log('hero title present:', vHtml.includes('Take Control of Your'));
console.log('cta present:', vHtml.includes('cr-hero-cta-btn'));
console.log('phone bp present:', vHtml.includes('cr-phone-bp'));
console.log('entry count:', (v.match(/^\s{2}"[a-z0-9-]+": \{/gm) || []).length);
