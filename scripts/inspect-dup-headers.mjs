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
  let i = 0;
  const occ = [];
  while ((i = html.indexOf("<header", i)) >= 0) {
    occ.push(i);
    i += 7;
  }
  console.log("=== " + key + " === header count:", occ.length);
  occ.forEach((o, n) => {
    const snippet = html.slice(o, o + 140).replace(/\n/g, " ");
    console.log("  [" + n + "] @" + o + ":", snippet);
  });
  // also find </header>
  let j = 0;
  const ends = [];
  while ((j = html.indexOf("</header>", j)) >= 0) {
    ends.push(j);
    j += 9;
  }
  console.log("  </header> count:", ends.length);
}
