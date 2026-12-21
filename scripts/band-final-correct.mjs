import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== FINAL corrections: release locked band aspect/row heights, 2-line tools heading, cover texture ===== */",
  "#main .dra-tools-band{aspect-ratio:auto!important;height:auto!important;min-height:0!important;max-height:none!important;background:var(--dt-texture) center top/cover no-repeat,#f4ecdc!important}",
  "#main .dra-tools-band #tax-training{grid-template-rows:auto!important;grid-auto-rows:auto!important;height:auto!important;min-height:0!important;align-items:center!important}",
  "#main .dra-tools-band #tax-training>*{min-height:0!important}",
  "#main .dra-tools-band #resources.programs{grid-template-columns:minmax(300px,.85fr) minmax(0,1fr) minmax(0,1fr)!important;grid-template-rows:auto!important;grid-auto-rows:auto!important;height:auto!important}",
  "#main .dra-tools-band #resources.programs h2{font-size:clamp(22px,1.78vw,27px)!important;line-height:1.16!important}",
  "#main .dra-tools-band #resources.programs .dt-programs-head{align-self:start!important;height:auto!important}",
  "@media(max-width:700px){#main .dra-tools-band{background:var(--dt-texture) center top/cover no-repeat,#f4ecdc!important}#main .dra-tools-band #resources.programs{grid-template-columns:1fr!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended corrections bytes:", css.length);
