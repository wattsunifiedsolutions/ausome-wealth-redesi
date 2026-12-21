import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

const chevron =
  'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 14 9%22%3E%3Cpath d=%22M1 1l6 6 6-6%22 fill=%22none%22 stroke=%22%23886832%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E")';

const oldSel =
  "main#main.dra-contact-page .dra-general-fields select{appearance:none;-webkit-appearance:none;-moz-appearance:none;padding-right:44px!important;cursor:pointer;background:linear-gradient(180deg,#fffaf0,#fbf5e7) " +
  chevron +
  " no-repeat right 16px center/14px 9px!important}";
if (!s.includes(oldSel)) throw new Error("select css not found");

// Longhand background layers: the shorthand rejects the 3-value position + slash size.
const newSel =
  "main#main.dra-contact-page .dra-general-fields select{appearance:none;-webkit-appearance:none;-moz-appearance:none;padding-right:44px!important;cursor:pointer;" +
  "background-image:" +
  chevron +
  ",linear-gradient(180deg,#fffaf0,#fbf5e7)!important;" +
  "background-repeat:no-repeat,repeat!important;" +
  "background-position:right 16px center,0 0!important;" +
  "background-size:14px 9px,auto!important}";

s = s.replace(oldSel, newSel);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: select chevron via longhand background layers");
