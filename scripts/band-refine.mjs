import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const CSS = `
/* --- band refinement pass 2 --- */
#main .dra-tools-band{
  background:
    radial-gradient(125% 130% at 4% 0%, rgba(255,254,250,.60), rgba(255,254,250,0) 58%),
    radial-gradient(115% 140% at 97% 100%, rgba(198,164,110,.26), rgba(198,164,110,0) 64%),
    linear-gradient(180deg, rgba(255,250,238,.28), rgba(238,222,193,.32)),
    var(--dt-texture) 0 0/100% 100% no-repeat,
    #f3e9d6 !important;
}
#main .dra-tools-band::after{
  height:4px !important;
  background:linear-gradient(90deg,#b8945c 0%,#e8d3a4 30%,#f6ecd4 50%,#e8d3a4 70%,#b8945c 100%) !important;
  box-shadow:0 -1px 0 rgba(160,124,71,.22) !important;
}
#main .dra-tools-band #tax-training{max-width:1360px !important}
#main .dra-tools-band #resources.programs{
  max-width:1360px !important;
  grid-template-columns:minmax(0,.95fr) minmax(0,1.03fr) minmax(0,1.03fr) !important;
  gap:clamp(20px,2.2vw,34px) !important;
}
#main .dra-tools-band #resources.programs .dt-programs-head{align-self:center !important}
#main .dra-tools-band #resources.programs article{
  grid-template-columns:minmax(0,42%) minmax(0,1fr) !important;
}
`;

// collapse to a single line: literal newlines are illegal inside the html string
const oneLine = CSS.replace(/\r?\n/g, " ").replace(/\s{2,}/g, " ").trim();

const bandIdx = s.indexOf('<div class="dra-tools-band">');
if (bandIdx < 0) throw new Error("band markup not found");
const styleEnd = s.lastIndexOf("</style>", bandIdx);
if (styleEnd < 0) throw new Error("style end not found");

s = s.slice(0, styleEnd) + oneLine + s.slice(styleEnd);
fs.writeFileSync(file, s);
console.log("ok: refinement appended,", oneLine.length, "chars");
