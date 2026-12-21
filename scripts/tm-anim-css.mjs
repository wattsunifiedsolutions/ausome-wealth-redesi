import fs from "fs";

const file = "src/content/dra-pages.ts";
const src = fs.readFileSync(file, "utf8");

const anchor =
  '<section class="m6" style="background:#f7f2e8;color:#00183d"><p style="color:#b08d4f;letter-spacing:2px;font-weight:800;font-size:13px">SEE THE BUSINESS OPPORTUNITY</p>';

if (src.split(anchor).length - 1 !== 1) {
  throw new Error("anchor not unique");
}

const css =
  "<style>" +
  ".m6 .m6grid .m6card{opacity:0;transform:translateY(18px);transition:opacity .62s cubic-bezier(.22,.61,.36,1),transform .62s cubic-bezier(.22,.61,.36,1),box-shadow .3s ease}" +
  ".m6 .m6grid .m6card b{font-variant-numeric:tabular-nums}" +
  ".m6.m6-anim-in .m6grid .m6card{opacity:1;transform:translateY(0)}" +
  ".m6.m6-anim-in .m6grid .m6card:nth-child(2){transition-delay:.12s}" +
  ".m6.m6-anim-in .m6grid .m6card:nth-child(3){transition-delay:.24s}" +
  ".m6.m6-anim-done .m6grid .m6card{transition-delay:0s}" +
  "@media (hover:hover) and (min-width:761px){.m6.m6-anim-done .m6grid .m6card:hover{transform:translateY(-6px);box-shadow:0 18px 38px rgba(184,150,87,.28)}}" +
  "@media (prefers-reduced-motion:reduce){.m6 .m6grid .m6card{opacity:1;transform:none;transition:none}}" +
  "</style>";

const next = src.replace(anchor, css + anchor);
fs.writeFileSync(file, next);
console.log("inserted css, delta bytes", next.length - src.length);
