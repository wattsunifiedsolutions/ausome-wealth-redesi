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
  const re = /<header[\s\S]*?<\/header>/g;
  let m;
  const blocks = [];
  while ((m = re.exec(html)) !== null) {
    blocks.push({ start: m.index, end: re.lastIndex, text: m[0] });
  }
  console.log("=== " + key + " === header blocks:", blocks.length);
  blocks.forEach((b, n) => {
    // show 40 chars before and the block
    const before = html.slice(Math.max(0, b.start - 80), b.start).replace(/\n/g, " ");
    console.log("--- [" + n + "] @" + b.start + ".." + b.end + " len=" + b.text.length);
    console.log("    BEFORE: ..." + before);
    console.log("    BLOCK:  " + b.text.slice(0, 200).replace(/\n/g, " "));
    // show what comes after
    const after = html.slice(b.end, b.end + 80).replace(/\n/g, " ");
    console.log("    AFTER:  " + after);
  });
}
