import fs from 'fs';
const file = 'src/content/dra-pages.ts';
let src = fs.readFileSync(file, 'utf8');

const map = {
  'https://vibe.filesafe.space/1795100135767119492/assets/bfba01b2-22e1-4bd2-91f1-687af2a6907c.webp': 'https://vibe.filesafe.space/1795100135767119492/assets/e7b7f992-8ebe-4bb3-af56-613078aa1c71.webp',
  'https://vibe.filesafe.space/1795100135767119492/assets/3c76e01d-a29b-416c-a120-b6e2e8eff050.webp': 'https://vibe.filesafe.space/1795100135767119492/assets/36c540df-a060-4f8d-84d7-82a1b391ae5c.webp',
  'https://vibe.filesafe.space/1795100135767119492/assets/96c4f688-39a0-42d6-b7f0-19d0f885483e.webp': 'https://vibe.filesafe.space/1795100135767119492/assets/2fd930fe-2af4-4d22-b304-1adef102424a.webp',
};

let count = 0;
for (const [old, nu] of Object.entries(map)) {
  if (src.includes(old)) {
    src = src.split(old).join(nu);
    count++;
    console.log('replaced:', old.slice(-44), '->', nu.slice(-44));
  } else {
    console.log('NOT FOUND:', old);
  }
}
fs.writeFileSync(file, src);
console.log('total replaced:', count);