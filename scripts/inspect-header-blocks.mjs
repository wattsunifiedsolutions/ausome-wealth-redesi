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
  // find all <header ... </header> blocks
  const re = /<header[\s\S]*?<\/header>/g;
  let m;
  const blocks = [];
  while ((m = re.exec(html)) !== null) {
    blocks.push({ start: m.index, end: re.lastIndex, len: m[0].length, head: m[0].slice(0, 80) });
  }
  console.log("=== " + key + " === header blocks:", blocks.length);
  blocks.forEach((b, n) => {
    console.log("  [" + n + "] @" + b.start + ".." + b.end + " len=" + b.len + " : " + b.head.replace(/\n/g, " "));
  });
  // context: what comes right before each header
  blocks.forEach((b, n) => {
    const before = html.slice(Math.max(0, b.start - 60), b.start).replace(/\n/g, " ");
    console.log("    before[" + n + "]: ..." + before);
  });
}
