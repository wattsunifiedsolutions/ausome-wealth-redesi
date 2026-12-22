import fs from "node:fs";

const file = "src/components/dra-page-styles.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// Root cause: this global rule forces ivory text on the first section that
// contains an image (intended for dark photographic heroes). The checkout and
// onboarding heroes only contain the DRA logo on a light cream panel, so their
// headline/subcopy became ivory-on-cream. Exclude those light heroes.
const pairs = [
  [
    "main>section:first-of-type:has(img) h1{",
    "main>section:first-of-type:has(img):not(.cc-hero):not(.co-hero) h1{",
  ],
  [
    "main>section:first-of-type:has(img) p{",
    "main>section:first-of-type:has(img):not(.cc-hero):not(.co-hero) p{",
  ],
];

for (const [from, to] of pairs) {
  if (!s.includes(from)) throw new Error("target not found: " + from);
  s = s.split(from).join(to);
}

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("global hero text override scoped away from light heroes");
