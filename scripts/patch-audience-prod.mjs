import fs from 'fs';
const file = 'src/content/dra-pages.ts';
let src = fs.readFileSync(file, 'utf8');

const map = {
  'https://vibe.filesafe.space/1795100135767119492/assets/e7b7f992-8ebe-4bb3-af56-613078aa1c71.webp': 'https://ausome-wealth-redesi.vibepreview.app/assets/audience-family.webp',
  'https://vibe.filesafe.space/1795100135767119492/assets/36c540df-a060-4f8d-84d7-82a1b391ae5c.webp': 'https://ausome-wealth-redesi.vibepreview.app/assets/audience-credit.webp',
  'https://vibe.filesafe.space/1795100135767119492/assets/2fd930fe-2af4-4d22-b304-1adef102424a.webp': 'https://ausome-wealth-redesi.vibepreview.app/assets/audience-business.webp',
};

let count = 0;
for (const [old, nu] of Object.entries(map)) {
  const before = src.split(old).length - 1;
  if (before > 0) {
    src = src.split(old).join(nu);
    count += before;
    console.log('replaced', before, 'x:', old, '->', nu);
  } else {
    console.log('NOT FOUND:', old);
  }
}
fs.writeFileSync(file, src);
console.log('total replaced:', count);