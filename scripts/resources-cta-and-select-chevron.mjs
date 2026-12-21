import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// 1. CTA: title case (matches the page's own "Explore Digital Products" button)
const oldCta =
  '.rd2-path-cta{font-size:13px!important;letter-spacing:.06em!important;text-transform:uppercase!important;padding:14px 34px!important;min-height:48px!important;box-shadow:0 12px 26px rgba(4,14,26,.32)!important}';
if (!s.includes(oldCta)) throw new Error("cta css not found");
s = s.replace(
  oldCta,
  '.rd2-path-cta{font-size:14px!important;letter-spacing:.02em!important;text-transform:none!important;padding:14px 34px!important;min-height:48px!important;box-shadow:0 12px 26px rgba(4,14,26,.32)!important}',
);

// 2. Select: real chevron that survives the global premium form !important rules
const oldSel =
  'main#main.dra-contact-page .dra-general-fields select{appearance:none;-webkit-appearance:none;-moz-appearance:none;padding-right:40px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 14 9%22%3E%3Cpath d=%22M1 1l6 6 6-6%22 fill=%22none%22 stroke=%22%23886832%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:14px 9px}main#main.dra-contact-page .dra-general-fields select:invalid{color:#6b7280}';
if (!s.includes(oldSel)) throw new Error("select css not found");

const chevron =
  'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 14 9%22%3E%3Cpath d=%22M1 1l6 6 6-6%22 fill=%22none%22 stroke=%22%23886832%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E")';

const newSel =
  "main#main.dra-contact-page .dra-general-fields select{appearance:none;-webkit-appearance:none;-moz-appearance:none;padding-right:44px!important;cursor:pointer;background:linear-gradient(180deg,#fffaf0,#fbf5e7) " +
  chevron +
  " no-repeat right 16px center/14px 9px!important}" +
  "main#main.dra-contact-page .dra-general-fields select:invalid{color:#6b7280!important}" +
  "main#main.dra-contact-page .dra-general-fields select:valid{color:#0b2340!important}";

s = s.replace(oldSel, newSel);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: title-case CTA + visible select chevron");
