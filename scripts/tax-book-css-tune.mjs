import fs from "fs";
const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

// The site already sets html{scroll-padding-top:96px}; an extra scroll-margin
// doubled the offset. Drop it.
const margin = "#main.tax-prep-page #book-tax{scroll-margin-top:96px}";
if (!src.includes(margin)) {
  console.log("ERR: scroll-margin rule not found");
  process.exit(1);
}
src = src.replace(margin, "");

// Tighter mobile frame so the calendar card does not carry a large empty gap.
const mob = "@media(max-width:640px){#main.tax-prep-page .tp-book{padding:32px 14px 40px}#main.tax-prep-page .tp-book-frame iframe{height:1000px;min-height:860px}}";
if (!src.includes(mob)) {
  console.log("ERR: mobile rule not found");
  process.exit(1);
}
src = src.replace(
  mob,
  "@media(max-width:640px){#main.tax-prep-page .tp-book{padding:32px 14px 40px}#main.tax-prep-page .tp-book-frame iframe{height:900px;min-height:780px}}",
);

fs.writeFileSync(FILE, src);
const v = fs.readFileSync(FILE, "utf8");
console.log("scroll-margin removed:", !v.includes(margin));
console.log("mobile height 900:", v.includes("height:900px;min-height:780px"));
