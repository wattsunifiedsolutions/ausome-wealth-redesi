import fs from "node:fs";

const files = [
  "src/content/dra-pages.ts",
  "public/home.css",
  "public/styles.css",
  "public/global-polish.css",
  "public/navigation.css",
  "src/components/DraPage.tsx",
  "src/components/ServicesMenu.tsx",
];

const tokens = [
  "service-arrow",
  "\u2192",
  "&rarr;",
  "\u203a",
  "&rsaquo;",
  "\u00bb",
  "&raquo;",
  "rotate(45deg)",
  "border-width:0 2px 2px 0",
  "border-width: 0 2px 2px 0",
  "chevron",
  "caret",
  "polyline",
  "<svg",
  "arrow",
];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, "utf8");
  for (const t of tokens) {
    let idx = -1;
    let n = 0;
    const hits = [];
    while ((idx = s.indexOf(t, idx + 1)) !== -1) {
      n++;
      if (hits.length < 4) hits.push(s.slice(Math.max(0, idx - 70), idx + 70).replace(/\n/g, "\u23ce"));
    }
    if (n) {
      console.log(`\n### ${f} :: "${t}" x${n}`);
      for (const h of hits) console.log("   ..." + h + "...");
    }
  }
}
