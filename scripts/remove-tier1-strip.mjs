import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const start = content.indexOf('"tax-mentorship":');
if (start === -1) { console.error("tax-mentorship key not found"); process.exit(1); }

const htmlMarker = content.indexOf("html: '", start);
const endMarker = content.indexOf("',\n  },\n  \"interior-review", htmlMarker);
if (htmlMarker === -1 || endMarker === -1) { console.error("bounds not found", htmlMarker, endMarker); process.exit(1); }

const htmlStart = htmlMarker + 7; // length of "html: '"
let html = content.slice(htmlStart, endMarker);
console.log("html length:", html.length);

// 1. Remove CSS block: .tm-tier-strip { through to just before .tm-cta-section {
const cssStart = html.indexOf(".tm-tier-strip {");
const cssEnd = html.indexOf(".tm-cta-section {");
if (cssStart !== -1 && cssEnd !== -1 && cssEnd > cssStart) {
  html = html.slice(0, cssStart) + html.slice(cssEnd);
  console.log("Removed tier CSS block, chars removed:", cssEnd - cssStart);
} else {
  console.log("WARN: tier CSS block not found");
}

// 2. Remove HTML markup: <div class="tm-tier-strip">...</div>
const stripStart = html.indexOf('<div class="tm-tier-strip">');
if (stripStart !== -1) {
  const innerStart = html.indexOf('<div class="tm-tier-inner">', stripStart);
  if (innerStart !== -1) {
    const innerClose = html.indexOf("</div>", innerStart);
    if (innerClose !== -1) {
      const outerClose = html.indexOf("</div>", innerClose + 6);
      if (outerClose !== -1) {
        const stripEnd = outerClose + 6;
        html = html.slice(0, stripStart) + html.slice(stripEnd);
        console.log("Removed tier strip HTML markup");
      } else { console.log("WARN: outerClose not found"); }
    } else { console.log("WARN: innerClose not found"); }
  } else { console.log("WARN: innerStart not found"); }
} else {
  console.log("WARN: tm-tier-strip markup not found");
}

// Verify
const checks = ["tm-tier-strip", "Enroll In Tier 1", "View Tier 1", "Referral Agent"];
let allAbsent = true;
for (const ch of checks) {
  const present = html.includes(ch);
  console.log(`  "${ch}":`, present ? "STILL PRESENT" : "absent");
  if (present) allAbsent = false;
}
console.log("All tier references absent:", allAbsent);

content = content.slice(0, htmlStart) + html + content.slice(endMarker);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Done. New html length:", html.length);