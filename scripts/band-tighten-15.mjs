import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== Tighten connected band ~15%: smaller flyers (240->204), tighter padding/gaps, headings unchanged ===== */",
  // flyers: 240px -> 204px at desktop, equal height, aspect + shadow/border kept
  "#main .dra-tools-band #resources.programs img.dt-flyer{height:clamp(176px,13.4vw,204px)!important;border-radius:8px!important;box-shadow:0 16px 34px rgba(11,25,44,.22),0 2px 0 rgba(255,255,255,.6) inset!important}",
  // top row: padding 54.9 -> 46.7, gap 33.6 -> 28.5
  "#main .dra-tools-band #tax-training{padding:clamp(29px,3.06vw,47px) clamp(24px,5vw,72px)!important;gap:clamp(16px,1.87vw,29px)!important}",
  // bottom row: padding 51.9 -> 44, gap 25.9 -> 22
  "#main .dra-tools-band #resources.programs{padding:clamp(29px,2.9vw,44px) clamp(24px,5vw,72px)!important;gap:clamp(15px,1.8vw,22px)!important}",
  // flyer/text gap inside each product: 21.4 -> 18.2
  "#main .dra-tools-band #resources.programs article{gap:clamp(12px,1.2vw,19px)!important}",
  // internal text rhythm trimmed a touch
  "#main .dra-tools-band .dt-rule{margin:14px 0 0!important}",
  "#main .dra-tools-band #resources.programs .dt-product-copy h3{margin:0 0 9px!important}",
  "#main .dra-tools-band #resources.programs .dt-product-copy p{margin:0 0 14px!important}",
  // mobile: same ~15% trim, flyers stay full-width auto height (no upscale)
  "@media(max-width:700px){#main .dra-tools-band #tax-training{padding:26px 20px 22px!important;gap:15px!important}#main .dra-tools-band #resources.programs{padding:22px 20px 27px!important;gap:15px!important}#main .dra-tools-band #resources.programs article{gap:12px!important}#main .dra-tools-band #resources.programs img.dt-flyer{height:auto!important;width:100%!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended tighten-15 bytes:", css.length);
