import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const CSS = `
/* --- band responsive pass (must stay last) --- */
@media(max-width:1000px) and (min-width:701px){
  #main .dra-tools-band #resources.programs{
    grid-template-columns:minmax(0,1fr) minmax(0,1fr) !important;
    gap:clamp(18px,2.4vw,28px) !important;
  }
  #main .dra-tools-band #resources.programs .dt-programs-head{
    grid-column:1/-1 !important;align-self:start !important;
  }
  #main .dra-tools-band #resources.programs h2{font-size:26px !important}
}
@media(max-width:700px){
  #main .dra-tools-band #tax-training{
    grid-template-columns:1fr !important;gap:18px !important;padding:30px 20px 26px !important;
  }
  #main .dra-tools-band #tax-training > * + *{border-left:0 !important;padding-left:0 !important}
  #main .dra-tools-band #tax-training h2{font-size:26px !important}
  #main .dra-tools-band .dt-mentor-action{width:100% !important}
  #main .dra-tools-band .dt-mentor-action a{width:100% !important;min-height:52px !important}
  #main .dra-tools-band #resources.programs{
    grid-template-columns:1fr !important;gap:24px !important;
    padding:26px 20px 32px !important;max-width:100% !important;
  }
  #main .dra-tools-band #resources.programs .dt-programs-head{
    grid-column:auto !important;align-self:start !important;
  }
  #main .dra-tools-band #resources.programs article{
    grid-template-columns:minmax(0,38%) minmax(0,1fr) !important;gap:14px !important;
  }
  #main .dra-tools-band #resources.programs h3{font-size:17px !important}
  #main .dra-tools-band #resources.programs p{font-size:13px !important}
  #main .dra-tools-band #resources.programs article a.dt-product-button{
    min-height:48px !important;width:100% !important;
  }
}
`;

const oneLine = CSS.replace(/\r?\n/g, " ").replace(/\s{2,}/g, " ").trim();

const bandIdx = s.indexOf('<div class="dra-tools-band">');
if (bandIdx < 0) throw new Error("band markup not found");
const styleEnd = s.lastIndexOf("</style>", bandIdx);
if (styleEnd < 0) throw new Error("style end not found");

s = s.slice(0, styleEnd) + oneLine + s.slice(styleEnd);
fs.writeFileSync(file, s);
console.log("ok: responsive pass appended,", oneLine.length, "chars");
