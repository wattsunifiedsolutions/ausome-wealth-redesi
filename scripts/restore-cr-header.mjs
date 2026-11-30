import fs from 'fs';

const file = 'src/content/dra-pages.ts';
let src = fs.readFileSync(file, 'utf8');

// --- Extract the header markup from tax-services ---
const tsStart = src.indexOf('"tax-services"');
const tsHtmlStart = src.indexOf('html:', tsStart);
const tsStrStart = src.indexOf("'", tsHtmlStart);
const skipIdx = src.indexOf('<a class="skip-link"', tsStrStart);
const mainIdx = src.indexOf('\n<main id="main"', tsStrStart);
let headerMarkup = src.slice(skipIdx, mainIdx);

// --- Adjust for credit-resources: move aria-current="page" to Credit Services ---
headerMarkup = headerMarkup
  .replace('<a href="/tax-services.html" aria-current="page">Tax Preparation</a>',
           '<a href="/tax-services.html">Tax Preparation</a>')
  .replace('<a href="/credit-resources.html">Credit Services</a>',
           '<a href="/credit-resources.html" aria-current="page">Credit Services</a>');

// --- Insert into credit-resources ---
const crStart = src.indexOf('"credit-resources"');
const crHtmlStart = src.indexOf('html:', crStart);
const crStrStart = src.indexOf("'", crHtmlStart);

// The credit-resources html string currently starts with '<main id="main" class="credit-services">'
// We want to prepend: headerMarkup + '\n' before it.
const crStrContentStart = crStrStart + 1; // first char after opening quote
const beforeContent = src.slice(0, crStrContentStart);
const crContent = src.slice(crStrContentStart);

// crContent starts with '<main id="main" class="credit-services">'
if (!crContent.startsWith('<main id="main"')) {
  console.error('ERROR: credit-resources html does not start with <main>');
  process.exit(1);
}

// Build new content: headerMarkup + '\n' + existing content
const newCrContent = headerMarkup + '\n' + crContent;

src = beforeContent + newCrContent;

fs.writeFileSync(file, src);
console.log('Done. Inserted header markup (' + headerMarkup.length + ' chars) into credit-resources.');
console.log('First 200 chars of new content:', JSON.stringify(newCrContent.slice(0, 200)));