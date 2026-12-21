import fs from "fs";

const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const anchor = ".dfy-mock-panel::before{display:none}";
if (!s.includes(anchor)) throw new Error("anchor missing");

const add = [
  ".dfy-mock-corner--bl,.dfy-mock-corner--br{display:none}",
  "html body main .dfy-mock-btn-outline{border-radius:9999px!important}",
].join("");

s = s.replace(anchor, anchor + add);
fs.writeFileSync(p, s);
console.log("added", add.length);
