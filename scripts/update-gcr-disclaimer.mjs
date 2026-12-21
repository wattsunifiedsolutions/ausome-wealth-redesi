import fs from 'fs';

const FILE = 'src/content/dra-pages.ts';
const src = fs.readFileSync(FILE, 'utf8');

const oldText =
  'Monthly support focused on document preparation. Credit monitoring is outsourced and billed separately as a third-party service. It is required to maintain active participation in the credit repair program. Confirm current fees and billing terms before enrollment.';
const newText =
  'Monthly support focused on document preparation. Credit monitoring is outsourced and billed separately as a third-party service ($20/month). It is required to maintain active participation in the credit repair program. Confirm current fees and billing terms before enrollment.';

const count = src.split(oldText).length - 1;
console.log('occurrences of old text:', count);
if (count !== 1) {
  console.log('ABORT: expected exactly one occurrence');
  process.exit(1);
}

fs.writeFileSync(FILE, src.replace(oldText, newText));

const check = fs.readFileSync(FILE, 'utf8');
console.log('new text present:', check.includes(newText));
console.log('old text gone:', !check.includes(oldText));
