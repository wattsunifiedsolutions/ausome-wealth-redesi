// Lower the wide lounge-scene source breakpoint so the edge-to-edge scene
// loads on tablet (>= 761px) as well as desktop. The portrait stays as the
// mobile-only fallback (< 761px) so the approved mobile layout can show it
// first, full-width.
import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let src = readFileSync(file, "utf8");

const before = 'media="(min-width: 1101px)" srcset="/assets/deneshia-hero-scene.webp"';
const after = 'media="(min-width: 761px)" srcset="/assets/deneshia-hero-scene.webp"';

if (!src.includes(before)) {
  console.error("hero source media string not found — already changed or moved");
  process.exit(1);
}
src = src.replace(before, after);
writeFileSync(file, src);
console.log("done — wide-scene source breakpoint lowered to 761px");