import { readFileSync } from "fs";
import { existsSync } from "fs";

const s = readFileSync("src/content/dra-pages.ts", "utf8");
const i = s.indexOf('"credit-resources":');
if (i === -1) { console.error("credit-resources missing"); process.exit(1); }
const j = s.slice(i + 3).indexOf('\n  "');
const block = s.slice(i, i + 3 + j);
const checks = ["Take Control of Your Credit", "Explore Our Resource Library", "Your Credit Journey Starts Here", "credit-client-hero.webp", "credit-band-0.webp", "credit-band-1.webp"];
let pass = true;
for (const c of checks) {
  const ok = block.includes(c);
  console.log((ok ? "OK  " : "MISS") + " " + c);
  if (!ok) pass = false;
}
// asset files present locally?
for (const a of ["public/assets/credit-client-hero.webp", "public/assets/credit-band-0.webp", "public/assets/credit-band-1.webp"]) {
  console.log((existsSync(a) ? "OK  " : "MISS") + " file " + a);
}
console.log(pass ? "CONTENT CHECKS PASS" : "CONTENT CHECKS FAILED");
