import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== View Product buttons: navy premium family, cloned from the Join 2027 VIP Waitlist button ===== */",
  "#main .dra-tools-band #resources.programs article a.dt-product-button{",
  "--vip-face:linear-gradient(165deg,#48698c 0%,#294c72 38%,#173655 70%,#102944);",
  "background:var(--vip-face) padding-box,linear-gradient(112deg,#c18a34,#ffedae 19%,#dca649 40%,#fff0bc 66%,#e7af53 88%,#ffe6a0) border-box!important;",
  "border:3px solid transparent!important;border-radius:10px!important;",
  "color:#fffaf0!important;-webkit-text-fill-color:#fffaf0!important;text-shadow:0 1px 2px #061226!important;",
  "box-shadow:inset 0 1px 1px #ffffff70,inset 0 -3px 5px #04152e66,0 2px 0 #82521b,0 5px 12px #0007!important;",
  "font:700 18px/1.2 Montserrat,Arial,sans-serif!important;letter-spacing:normal!important;text-transform:none!important;",
  "padding:0 34px!important;min-height:50px!important;width:auto!important;margin:auto 0 0!important;",
  "display:inline-flex!important;align-items:center!important;justify-content:center!important;text-decoration:none!important;",
  "transition:filter .2s ease,transform .2s ease,box-shadow .2s ease!important}",
  "#main .dra-tools-band #resources.programs article a.dt-product-button:hover{",
  "--vip-face:linear-gradient(165deg,#52779b,#315b86 42%,#173552);",
  "transform:translateY(-1px)!important;filter:none!important;",
  "box-shadow:inset 0 1px 1px #ffffff70,inset 0 -3px 5px #04152e66,0 3px 0 #82521b,0 8px 18px #00000059!important}",
  "#main .dra-tools-band #resources.programs article a.dt-product-button:focus-visible{outline:3px solid #fffaf0!important;outline-offset:4px!important}",
  "@media(max-width:700px){#main .dra-tools-band #resources.programs article a.dt-product-button{width:100%!important;min-height:50px!important;padding:0 20px!important;font-size:16px!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended navy button bytes:", css.length);
