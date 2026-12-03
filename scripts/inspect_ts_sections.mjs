import * as fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts', 'utf8');
const key = '"tax-services": {';
const ki = src.indexOf(key);
const htmlStart = src.indexOf("html: '", ki);
let i = htmlStart + 7;
let decoded = '';
while (i < src.length) {
  const ch = src[i];
  if (ch === '\\' && i + 1 < src.length) {
    const next = src[i+1];
    if (next === 'n') decoded += '\n';
    else if (next === 't') decoded += '\t';
    else if (next === "'") decoded += "'";
    else if (next === '\\') decoded += '\\';
    else decoded += next;
    i += 2;
  } else if (ch === "'") break;
  else { decoded += ch; i++; }
}

const mainIdx = decoded.indexOf('<main');
const mainEnd = decoded.indexOf('</main>');
const mainContent = decoded.slice(mainIdx, mainEnd + 7);

// Show tp-smarter section
const smarterStart = mainContent.indexOf('tp-smarter');
const smarterEnd = mainContent.indexOf('tp-audience');
console.log('=== tp-smarter section ===');
console.log(mainContent.slice(smarterStart - 50, smarterEnd).trim());

// Show tp-audience section
const audStart = mainContent.indexOf('tp-audience');
const audEnd = mainContent.indexOf('tp-pricing');
console.log('\n=== tp-audience section ===');
console.log(mainContent.slice(audStart - 50, audEnd).trim());

// Show tp-pricing section (first 800 chars)
const priceStart = mainContent.indexOf('tp-pricing');
const priceEnd = mainContent.indexOf('tp-process');
console.log('\n=== tp-pricing section ===');
const priceSection = mainContent.slice(priceStart - 50, priceEnd);
console.log(priceSection.slice(0, 1000));

// Show tp-process section
const procStart = mainContent.indexOf('tp-process');
const procEnd = mainContent.indexOf('tp-faq');
console.log('\n=== tp-process section ===');
console.log(mainContent.slice(procStart - 50, procEnd).trim());

// Show tp-faq section
const faqStart = mainContent.indexOf('tp-faq');
const faqEnd = mainContent.indexOf('tp-vip');
console.log('\n=== tp-faq section ===');
console.log(mainContent.slice(faqStart - 50, faqEnd).trim());

// Show tp-vip section
const vipStart = mainContent.indexOf('tp-vip');
console.log('\n=== tp-vip section ===');
console.log(mainContent.slice(vipStart - 50).trim());