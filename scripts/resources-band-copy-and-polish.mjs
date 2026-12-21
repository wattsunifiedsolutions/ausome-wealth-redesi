import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let src = fs.readFileSync(file, "utf8");
const before = src;

/* 1) Exact approved band copy (heading + line). Eyebrow and CTA untouched. */
const oldCopy =
  '<h2>Not Sure Where to Start?</h2><p class="rd2-path-line">Tell us whether it\u2019s credit or tax \u2014 we\u2019ll help you choose the right next step.</p>';
const newCopy =
  '<h2>Not sure where to start?</h2><p class="rd2-path-line">Choose Credit or Tax and we\u2019ll connect you right away.</p>';
if (!src.includes(oldCopy)) throw new Error("band copy not found");
src = src.replace(oldCopy, newCopy);

/* 2) Premium polish block, scoped to the Resources page only. */
const anchor =
  '<style>@import url("https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,500;0,600;1,500;1,600&family=Raleway:wght@500;600;700&display=swap");';
if (!src.includes(anchor)) throw new Error("polish anchor not found");

const polish =
  "<style>/* ===== Resources premium polish: one serif scale, framed flyers, premium cards, even rhythm ===== */" +
  "main#main.dra-resource-directory .rd2{font-family:Raleway,Arial,sans-serif}" +
  "main#main.dra-resource-directory .rd2 h1,main#main.dra-resource-directory .rd2 h2,main#main.dra-resource-directory .rd2 h3{font-family:\"Noto Serif Display\",Georgia,serif;font-weight:600;letter-spacing:-.022em}" +
  "main#main.dra-resource-directory .rd2 p{font-family:Raleway,Arial,sans-serif}" +
  "main#main.dra-resource-directory .rd2 .rd2-hero h1{font-weight:600;line-height:1.06}" +
  "main#main.dra-resource-directory .rd2 .rd2-hero h1 em{font-weight:600;font-style:italic;color:#d8bd87}" +
  "main#main.dra-resource-directory .rd2 .rd2-hero p:not(.rd2-eyebrow){font-size:clamp(15px,1.15vw,17px);line-height:1.6}" +
  "main#main.dra-resource-directory .rd2 .rd2-eyebrow{letter-spacing:2.4px}" +
  "main#main.dra-resource-directory .rd2 .rd2-flyer{border:1px solid rgba(214,183,131,.85);background:#fdfbf7}" +
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2{letter-spacing:-.022em}" +
  "main#main.dra-resource-directory .rd2 .rd2-section-head p{font-size:clamp(14.5px,1.05vw,16px);line-height:1.6;color:#3a4657}" +
  "main#main.dra-resource-directory .rd2 .rd2-product{border:1px solid #e2d8c4;border-radius:12px;background:#fffdf8;box-shadow:0 12px 28px rgba(11,35,64,.09);overflow:hidden}" +
  "main#main.dra-resource-directory .rd2 .rd2-cover-art{background:linear-gradient(160deg,#f4ede1,#e8dfcd)}" +
  "main#main.dra-resource-directory .rd2 .rd2-product h3{line-height:1.14;margin:0 0 10px;color:#0c2036}" +
  "main#main.dra-resource-directory .rd2 .rd2-product p{font-size:14.5px;line-height:1.58;color:#3a4657}" +
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{padding:clamp(42px,4.8vw,66px) 0 clamp(44px,5vw,68px)!important}" +
  "main#main.dra-resource-directory .rd2 .rd2-paths h2{letter-spacing:-.022em}" +
  "@media(max-width:760px){" +
  "main#main.dra-resource-directory .rd2 .rd2-grid{grid-auto-rows:1fr}" +
  "main#main.dra-resource-directory .rd2 .rd2-product{border-radius:10px}" +
  "main#main.dra-resource-directory .rd2 .rd2-flyer{border-radius:4px}" +
  "main#main.dra-resource-directory .rd2 .rd2-section-head p{font-size:14px}" +
  "main#main.dra-resource-directory .rd2 .rd2-product p{font-size:13.5px}" +
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{padding:38px 0 40px!important}" +
  "}" +
  "</style>";

src = src.replace(anchor, polish + anchor);

if (src === before) throw new Error("no changes applied");
fs.writeFileSync(file, src);

const check = (t) => console.log(t + ":", (src.match(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length);
check("Not sure where to start?");
check("Choose Credit or Tax and we\u2019ll connect you right away.");
check("Not Sure Where to Start?");
check("Credit Help");
check("Tax Help");
check("Start Here");
console.log("ok");
