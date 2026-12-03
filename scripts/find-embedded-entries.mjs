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
  // Find all "html: '" markers within the extracted html — these are embedded entry starts
  const markers = [];
  let i = 0;
  while ((i = html.indexOf("html: '", i)) >= 0) {
    markers.push(i);
    i += 7;
  }
  console.log("=== " + key + " === 'html: ' markers:", markers.length, markers);
  markers.forEach((m, n) => {
    console.log("  [" + n + "] @" + m + ": ..." + html.slice(m, m + 80).replace(/\n/g, " "));
  });
}
