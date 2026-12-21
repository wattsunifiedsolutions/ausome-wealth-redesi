import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const oldDesk =
  "main#main.dra-resource-directory .rd2 .rd2-cover-img{display:block;width:auto";
const newDesk =
  "main#main.dra-resource-directory .rd2 .rd2-product .rd2-cover-img{display:block;width:auto";

const oldMob =
  "main#main.dra-resource-directory .rd2 .rd2-cover-img{max-height:clamp(140px,40vw,180px)}}";
const newMob =
  "main#main.dra-resource-directory .rd2 .rd2-product .rd2-cover-img{max-height:clamp(140px,40vw,180px)}}";

if (s.split(oldDesk).length - 1 !== 1) throw new Error("desktop cover rule not unique");
if (s.split(oldMob).length - 1 !== 1) throw new Error("mobile cover rule not unique");

s = s.replace(oldDesk, newDesk).replace(oldMob, newMob);

fs.writeFileSync(file, s);
console.log("ok: cover-img specificity raised");
