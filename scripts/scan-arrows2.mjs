import fs from "node:fs";

const s = fs.readFileSync("src/content/dra-pages.ts", "utf8");

const pats = [
  /<[a-z]+[^>]*class="[^"]*(?:service-arrow|dra-service-arrow|caret|chev|arrow)[^"]*"[^>]*>/gi,
  /class="[^"]*(?:service-arrow|dra-service-arrow|caret|chev|arrow)[^"]*"[^>]*>[^<]{0,20}/gi,
  /&gt;|&#62;|&#x3e;/gi,
  /border-top:1px solid;border-right:1px solid;transform:rotate\(45deg\)/gi,
  /\.plus\b[^{]{0,40}\{/gi,
  /faqs-plus/gi,
];

for (const p of pats) {
  const hits = [...s.matchAll(p)];
  if (!hits.length) continue;
  console.log(`\n### ${p} x${hits.length}`);
  for (const h of hits.slice(0, 12)) {
    const i = h.index ?? 0;
    console.log("   ..." + s.slice(Math.max(0, i - 90), i + 130).replace(/\n/g, "\u23ce") + "...");
  }
}
