import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const anchor = '</style><div class="dra-tools-band">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

// The baked banner texture carries a leftover dark smudge from the old
// product photo. Replace it with a clean, artifact-free parchment built from
// gradients so both connected sections share one continuous premium surface.
const parchment = [
  "linear-gradient(135deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 42%)",
  "linear-gradient(118deg,rgba(198,171,128,.13) 0 16%,rgba(255,255,255,0) 16.3% 38%,rgba(198,171,128,.10) 38.3% 55%,rgba(255,255,255,0) 55.3% 74%,rgba(198,171,128,.09) 74.3% 88%,rgba(255,255,255,0) 88.3%)",
  "radial-gradient(ellipse 58% 46% at 16% 8%,rgba(255,255,255,.70),rgba(255,255,255,0) 72%)",
  "radial-gradient(ellipse 52% 44% at 88% 92%,rgba(214,190,150,.22),rgba(214,190,150,0) 74%)",
  "linear-gradient(180deg,#f8f2e6 0%,#f4ebd9 46%,#efe3cd 100%)",
].join(",");

const css = [
  "/* ===== FINAL surface: clean continuous parchment (no baked artifacts) ===== */",
  `#main .dra-tools-band{background:${parchment}!important;background-repeat:no-repeat!important}`,
  "@media(max-width:700px){#main .dra-tools-band{background:" + parchment + "!important;background-repeat:no-repeat!important}}",
].join("");

s = s.replace(anchor, css + anchor);
fs.writeFileSync(file, s);
console.log("appended parchment bytes:", css.length);
