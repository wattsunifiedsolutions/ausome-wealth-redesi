import fs from 'fs';
const src = fs.readFileSync('src/content/dra-pages.ts','utf8');
const i = src.indexOf('class="tp-process');
console.log(src.slice(i-5, i+900));
