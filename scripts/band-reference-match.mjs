import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== Reference match: heading parity, gold rules both sides of checklist, full-width divider, title-case gold buttons ===== */",
  // top row: heading | checklist (rules both sides) | navy button
  "#main .dra-tools-band #tax-training{grid-template-columns:minmax(0,1.16fr) minmax(0,1fr) auto!important;gap:clamp(18px,2.2vw,36px)!important;border-bottom:0!important}",
  "#main .dra-tools-band #tax-training .dt-list{border-left:1px solid rgba(160,124,71,.45)!important;border-right:1px solid rgba(160,124,71,.45)!important;padding:2px clamp(16px,1.9vw,32px)!important}",
  "#main .dra-tools-band #tax-training .dt-mentor-action{border-left:0!important;padding-left:0!important}",
  // full-width thin gold divider between the two rows
  "#main .dra-tools-band #resources.programs{position:relative!important;grid-template-columns:minmax(352px,.8fr) minmax(0,1fr) minmax(0,1fr)!important;gap:clamp(18px,1.9vw,30px)!important}",
  "#main .dra-tools-band #resources.programs::before{content:\"\"!important;position:absolute!important;top:0!important;left:50%!important;transform:translateX(-50%)!important;width:100vw!important;height:1px!important;background:#c9a15f!important;opacity:.6!important;pointer-events:none!important}",
  // bottom heading at the same visual size/weight as the top heading
  "#main .dra-tools-band #resources.programs h2{font-size:clamp(24px,2.1vw,32px)!important;line-height:1.12!important;letter-spacing:-.02em!important}",
  // flyers: equal height, premium shadow
  "#main .dra-tools-band #resources.programs img.dt-flyer{height:clamp(206px,16vw,244px)!important;border-radius:8px!important;box-shadow:0 16px 34px rgba(11,25,44,.22),0 2px 0 rgba(255,255,255,.6) inset!important}",
  // gold-gradient View Product buttons, title case, navy text
  "#main .dra-tools-band #resources.programs article a.dt-product-button{text-transform:none!important;letter-spacing:.01em!important;font-size:14px!important;font-weight:700!important;padding:13px 26px!important;min-height:48px!important;border-radius:6px!important}",
  "@media(max-width:1000px) and (min-width:701px){#main .dra-tools-band #resources.programs{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}}",
  "@media(max-width:700px){#main .dra-tools-band #tax-training .dt-list{border-left:0!important;border-right:0!important;padding:0!important}#main .dra-tools-band #resources.programs{grid-template-columns:1fr!important}#main .dra-tools-band #resources.programs h2{font-size:26px!important}#main .dra-tools-band #resources.programs article a.dt-product-button{width:100%!important;min-height:50px!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended reference-match bytes:", css.length);
