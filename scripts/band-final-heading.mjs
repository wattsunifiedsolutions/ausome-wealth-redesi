import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== FINAL heading lockup: two clean lines, no orphan wrap ===== */",
  "#main .dra-tools-band #resources.programs{grid-template-columns:minmax(292px,.66fr) minmax(0,1fr) minmax(0,1fr)!important}",
  "#main .dra-tools-band #resources.programs h2{font-size:clamp(21px,1.58vw,24px)!important;line-height:1.18!important;text-wrap:balance!important}",
  "@media(max-width:1000px) and (min-width:701px){#main .dra-tools-band #resources.programs{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}}",
  "@media(max-width:700px){#main .dra-tools-band #resources.programs{grid-template-columns:1fr!important}#main .dra-tools-band #resources.programs h2{font-size:25px!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended heading lockup bytes:", css.length);
