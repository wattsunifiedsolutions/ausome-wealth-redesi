import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== FINAL balance: wider product columns, snug heading column ===== */",
  "#main .dra-tools-band #resources.programs{grid-template-columns:minmax(250px,.62fr) minmax(0,1fr) minmax(0,1fr)!important;gap:clamp(20px,2.1vw,34px)!important}",
  "#main .dra-tools-band #resources.programs h2{font-size:clamp(21px,1.64vw,25px)!important}",
  "#main .dra-tools-band #resources.programs img.dt-flyer{height:clamp(200px,16.4vw,250px)!important}",
  "#main .dra-tools-band #resources.programs .dt-product-copy p{font-size:clamp(13px,1vw,14.5px)!important;line-height:1.5!important}",
  "@media(max-width:1000px) and (min-width:701px){#main .dra-tools-band #resources.programs{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}}",
  "@media(max-width:700px){#main .dra-tools-band #resources.programs{grid-template-columns:1fr!important}#main .dra-tools-band #resources.programs img.dt-flyer{height:auto!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended balance bytes:", css.length);
