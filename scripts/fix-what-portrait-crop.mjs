import fs from "fs";

const p = "src/content/dra-pages.ts";
let src = fs.readFileSync(p, "utf8");

const oldCss = ".cr-what-portrait img{width:100%;height:auto;aspect-ratio:4/3.8;object-fit:cover;object-position:left center;display:block}";
const newCss = ".cr-what-portrait img{width:100%;height:auto;aspect-ratio:4/3.8;object-fit:cover;object-position:center top;display:block}";

if (!src.includes(oldCss)) {
  console.error("OLD CSS not found — already changed?");
  process.exit(1);
}

src = src.replace(oldCss, newCss);
fs.writeFileSync(p, src, "utf8");
console.log("Updated cr-what-portrait img object-position to center top");
