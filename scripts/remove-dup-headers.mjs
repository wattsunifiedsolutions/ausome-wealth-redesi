import fs from "fs";

const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");

// credit-resources is on line 111 (single-line html), tax-services on line 10.
// Each contains exactly one page-local <header class="dra-header">...</header> block.
// Remove it from both. The header markup differs slightly in escaping (credit-resources
// uses escaped quotes), so match both escaped and unescaped forms.

function removeHeaderFromLine(src, lineNum) {
  const lines = src.split("\n");
  const line = lines[lineNum - 1];
  // Match <header ... </header> with either escaped or unescaped quotes.
  // Use a non-greedy regex that tolerates \" sequences.
  const re = /<header(?:\\?")?[^>]*dra-header[\s\S]*?<\/header>/;
  const m = line.match(re);
  if (!m) {
    console.log("line " + lineNum + ": NO HEADER MATCH");
    return src;
  }
  console.log("line " + lineNum + ": removing header block len=" + m[0].length);
  const newline = line.replace(re, "");
  lines[lineNum - 1] = newline;
  return lines.join("\n");
}

src = removeHeaderFromLine(src, 10);   // tax-services
src = removeHeaderFromLine(src, 111);  // credit-resources

// Verify counts
const ts = src.split("\n")[9].match(/<header/g) || [];
const cr = src.split("\n")[110].match(/<header/g) || [];
console.log("tax-services headers now:", ts.length);
console.log("credit-resources headers now:", cr.length);

fs.writeFileSync(path, src);
console.log("WROTE", path, src.length, "bytes");
