import fs from "node:fs";
const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

const anchor = "main#main.dra-resource-directory .rd2 .rd2-book-scene{background:#071325}";
if (!s.includes(anchor)) throw new Error("anchor missing");

const add = [
  anchor,
  "main#main.dra-resource-directory .rd2 .rd2-book-scene:before,main#main.dra-resource-directory .rd2 .rd2-book-scene:after{content:none}",
  "main#main.dra-resource-directory .rd2 .rd2-product{grid-template-columns:36% minmax(0,1fr)}",
  "main#main.dra-resource-directory .rd2 .rd2-cover-art{min-height:0;padding:clamp(14px,1.6vw,20px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:26px clamp(20px,2vw,28px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product h3{font-size:clamp(24px,2.05vw,30px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product p{font:500 17px/1.55 Montserrat,Arial,sans-serif}",
].join("");

s = s.replace(anchor, add);

const phoneAnchor =
  "@media(max-width:830px){main#main.dra-resource-directory .rd2 .rd2-hero{min-height:0}";
if (!s.includes(phoneAnchor)) throw new Error("phone anchor missing");

const phoneAdd = [
  "@media(max-width:830px){main#main.dra-resource-directory .rd2 .rd2-hero{min-height:0}",
  "main#main.dra-resource-directory .rd2 .rd2-product{grid-template-columns:1fr}",
  "main#main.dra-resource-directory .rd2 .rd2-cover-art{min-height:0;padding:18px 18px 0}",
  "main#main.dra-resource-directory .rd2 .rd2-product .rd2-cover-img{max-height:210px}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:16px 18px 22px}",
  "main#main.dra-resource-directory .rd2 .rd2-product .rd2-btn{width:100%;min-height:48px}",
].join("");

s = s.replace(phoneAnchor, phoneAdd);

if (s === before) throw new Error("no changes");
fs.writeFileSync(file, s);
console.log("ok: refined");
