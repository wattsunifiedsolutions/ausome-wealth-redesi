import fs from "fs";

const src = fs.readFileSync("src/content/dra-pages.ts", "utf8");

function extractHtml(src, key) {
  const idx = src.indexOf('"' + key + '"');
  if (idx < 0) throw new Error("key " + key + " not found");
  const htmlIdx = src.indexOf("html:", idx);
  const endMarker = src.indexOf("\n    },", htmlIdx);
  const seg = src.slice(htmlIdx, endMarker);
  const lastQuote = seg.lastIndexOf("'");
  return seg.slice(6, lastQuote);
}

for (const key of ["credit-resources", "tax-services"]) {
  const html = extractHtml(src, key);
  console.log("=== " + key + " === extracted html length:", html.length);
  // Does it contain other entry markers?
  const htmlColonCount = (html.match(/html: '/g) || []).length;
  console.log("  'html: ' occurrences inside extracted:", htmlColonCount);
  console.log("  starts with:", JSON.stringify(html.slice(0, 60)));
  console.log("  ends with:", JSON.stringify(html.slice(-60)));
}
