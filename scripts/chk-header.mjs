import fs from "fs";
const s = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const start = s.indexOf('"credit-resources"');
const htmlStart = s.indexOf("html: '", start) + 7;
const htmlEnd = s.indexOf("',\n    css:", htmlStart);
const val = s.slice(htmlStart, htmlEnd);
// Decode the TS string value the way TS would: \n -> newline, \" -> ", \' -> ', \\ -> \
const decoded = val
  .replace(/\\n/g, "\n")
  .replace(/\\"/g, '"')
  .replace(/\\'/g, "'")
  .replace(/\\\\/g, "\\");
// Now check decoded header
console.log("decoded has <header:", decoded.includes("<header"));
const hi = decoded.indexOf("<header");
console.log("decoded header:", JSON.stringify(decoded.slice(hi, hi + 200)));
// Compare with what the browser got: the browser got <main id="main" class="credit-services">
// directly. That means React rendered only part. Check if decoded contains the header BEFORE main
const mi = decoded.indexOf('<main id="main" class="credit-services"');
console.log("header before main:", hi >= 0 && hi < mi);
