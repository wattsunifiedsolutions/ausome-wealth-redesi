import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;
const b64 = fs.readFileSync("/tmp/browser/bgflow/texture.b64", "utf8").trim();

/* 1. Give the shared band container the same premium parchment texture the live
      site uses, stretched exactly like live (0 0 / 100% 100% no-repeat). */
const bandOld = ".dra-tools-band{background:#f5efe5;";
const bandNew =
  '.dra-tools-band{--dt-texture:url("data:image/webp;base64,' +
  b64 +
  '");background:#f5efe5 var(--dt-texture) 0 0/100% 100% no-repeat;';
if (!s.includes(bandOld)) throw new Error("band background rule not found");
s = s.replace(bandOld, bandNew);

/* 2. Drop the upper section's own flat fill so the band texture flows through
      both connected sections with no colour break at the boundary. */
const mentorOld =
  "#main .dra-tools-band .dt-mentor{border-bottom:1px solid #e0d3bf;background:#f8f3e9}";
const mentorNew = "#main .dra-tools-band .dt-mentor{border-bottom:1px solid #e0d3bf}";
if (!s.includes(mentorOld)) throw new Error("dt-mentor rule not found");
s = s.replace(mentorOld, mentorNew);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: band texture applied, mentor flat fill removed");
