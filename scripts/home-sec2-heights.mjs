import fs from "node:fs";
const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

const edits = [
  // --- Desktop card density: trim vertical padding + icon/title/CTA spacing ---
  [
    "padding:20px 16px 17px;background:linear-gradient(145deg,#fffdf8",
    "padding:14px 16px 12px;background:linear-gradient(145deg,#fffdf8",
    1,
  ],
  [
    "#main .services .service-card-icon{display:block;width:fit-content;max-width:100%;height:46px;margin:0 auto 9px;",
    "#main .services .service-card-icon{display:block;width:fit-content;max-width:100%;height:42px;margin:0 auto 7px;",
    1,
  ],
  [
    "#main .services .service-card-icon svg{display:block;width:46px;height:46px;",
    "#main .services .service-card-icon svg{display:block;width:42px;height:42px;",
    1,
  ],
  [
    "#main .services .service-card h3{margin:0 0 10px;",
    "#main .services .service-card h3{margin:0 0 8px;",
    1,
  ],
  [
    "#main .services .service-card .service-cta{display:inline-block;margin:12px auto 0;",
    "#main .services .service-card .service-cta{display:inline-block;margin:9px auto 0;",
    1,
  ],
  // --- Mobile: compact stacked cards with explicit heights ---
  [
    "#main .services .service-card{padding:18px 16px 16px}",
    "#main .services .service-card{padding:16px 16px 14px;min-height:200px;display:flex;flex-direction:column;justify-content:center;align-items:center}#main .services .service-card:last-child{min-height:242px}",
    1,
  ],
  // --- Rename the founder CTA ---
  [
    '<a class="dfb-btn" href="/book-a-consultation">Work With Deneshia</a>',
    '<a class="dfb-btn" href="/about">Meet Deneshia</a>',
    1,
  ],
];

for (const [find, replace, expected] of edits) {
  const count = src.split(find).length - 1;
  if (count !== expected) {
    console.error(`MISMATCH (${count} vs ${expected}): ${find.slice(0, 100)}`);
    process.exit(1);
  }
  src = src.split(find).join(replace);
}

fs.writeFileSync(FILE, src);
console.log("patched");
