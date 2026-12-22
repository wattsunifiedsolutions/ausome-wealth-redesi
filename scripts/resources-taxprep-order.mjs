import fs from "node:fs";
const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const marker = "/* ===== Resources: exact /tax-preparation premium reference =====";
const i = s.indexOf(marker);
if (i < 0) throw new Error("block not found");
const st = s.lastIndexOf("<style>", i);
const en = s.indexOf("</style>", i) + "</style>".length;
let block = s.slice(st, en);

// 1) remove the block from its current (early) position
s = s.slice(0, st) + s.slice(en);

// 2) re-insert it AFTER the big rd2 style block that starts with the Google font @import
const bigStart = s.indexOf('<style>@import url("https://fonts.googleapis.com/css2?family=Noto+Serif+Display');
if (bigStart < 0) throw new Error("big block not found");
const bigEnd = s.indexOf("</style>", bigStart) + "</style>".length;

// 3) specificity / important fixes inside the block
block = block.replace(
  "main#main.dra-resource-directory .rd2 .rd2-inner{max-width:1180px}",
  "main#main.dra-resource-directory .rd2 .rd2-inner{max-width:1180px}main#main.dra-resource-directory .rd2 .rd2-hero .rd2-inner{max-width:1180px}",
);
block = block.replace(
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead{display:inline-block;font:700 12px/1.4 Montserrat,Arial,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#d6c08f!important;border-bottom:3px solid #d6c08f;padding:0 0 6px;margin:0 0 14px!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead{display:inline-block!important;font:700 12px/1.4 Montserrat,Arial,sans-serif!important;letter-spacing:2.5px!important;text-transform:uppercase!important;color:#d6c08f!important;border-bottom:3px solid #d6c08f!important;padding:0 0 6px!important;margin:0 0 14px!important}",
);

s = s.slice(0, bigEnd) + block + s.slice(bigEnd);
fs.writeFileSync(file, s);
console.log("ok: block moved after the main rd2 stylesheet");
