import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

const img1 =
  '<article><img src="https://files.leadconnectorhq.com/file/6b299810bb74fe81e1aed22a/screenshot-2026-12-21-123405.png" alt="Guided Credit Repair" width="471" height="615" /><h3>Guided Credit Repair</h3>';
const img2 =
  '<article><img src="https://files.leadconnectorhq.com/file/6b299b49bb74fe81e1af4314/homebuyerreadyprogram.png" alt="Home Buyer Ready Program" width="1086" height="1448" /><h3>Home Buyer Ready Program</h3>';

if (!s.includes(img1)) throw new Error("guided credit repair image markup not found");
if (!s.includes(img2)) throw new Error("home buyer ready image markup not found");

s = s.replace(img1, "<article><h3>Guided Credit Repair</h3>");
s = s.replace(img2, "<article><h3>Home Buyer Ready Program</h3>");

// Close the image space cleanly: no leftover 30% image column on mobile,
// and a touch of top padding so the text cards stay balanced.
const anchor =
  '#main .dra-tools-band #resources.programs h3,#main .dra-tools-band #resources.programs p,#main .dra-tools-band #resources.programs article a{margin:0!important;text-align:left!important;text-wrap:pretty!important}}</style><div class="dra-tools-band">';
const replacement =
  '#main .dra-tools-band #resources.programs h3,#main .dra-tools-band #resources.programs p,#main .dra-tools-band #resources.programs article a{margin:0!important;text-align:left!important;text-wrap:pretty!important}}#main .dra-tools-band #resources.programs article{padding-top:6px!important}@media(max-width:680px){#main .dra-tools-band #resources.programs article{grid-template-columns:1fr!important;gap:0!important;padding:0!important}}</style><div class="dra-tools-band">';

if (!s.includes(anchor)) throw new Error("style anchor not found");
s = s.replace(anchor, replacement);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: images removed, mobile grid collapsed to one column");
