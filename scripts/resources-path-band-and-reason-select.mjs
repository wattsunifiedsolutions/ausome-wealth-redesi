import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// ---------------------------------------------------------------
// 1. Resources: replace the two path cards with ONE premium navy band
// ---------------------------------------------------------------
const startMark = '<section class="rd2-free rd2-paths">';
if (s.split(startMark).length - 1 !== 1) throw new Error("path section not unique");
const a = s.indexOf(startMark);
const b = s.indexOf("</section>", a) + "</section>".length;
const oldMarkup = s.slice(a, b);

const newMarkup =
  '<section class="rd2-free rd2-paths"><div class="rd2-inner">' +
  '<div class="rd2-path-band">' +
  '<p class="rd2-path-lead">Pick your path</p>' +
  "<h2>Not Sure Where to Start?</h2>" +
  '<p class="rd2-path-line">Tell us whether it\u2019s credit or tax \u2014 we\u2019ll help you choose the right next step.</p>' +
  '<a class="rd2-btn gold rd2-path-cta" href="/contact">Let\u2019s Connect</a>' +
  "</div></div></section>";

s = s.replace(oldMarkup, newMarkup);

// ---------------------------------------------------------------
// 2. Replace the path CSS block (no cards, no gold text links)
// ---------------------------------------------------------------
const cssStart = s.indexOf("<style>/* ===== Pick your path:");
if (cssStart < 0) throw new Error("path css block not found");
const cssEnd = s.indexOf("</style>", cssStart) + "</style>".length;
const oldCss = s.slice(cssStart, cssEnd);

const P = "main#main.dra-resource-directory .rd2 .rd2-paths ";

const css =
  "<style>" +
  "/* ===== Pick your path: one premium navy band, single gold CTA, gold trim into the footer ===== */" +
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{" +
  "padding:clamp(44px,5.4vw,74px) 0 clamp(46px,5.6vw,76px)!important;" +
  "background:linear-gradient(110deg,#0d1e33,#142b47)!important;" +
  "color:#fffaf2!important;" +
  "border-top:1px solid rgba(201,166,107,.5)!important;" +
  "border-bottom:3px solid #c9a66b!important}" +
  P +
  ".rd2-path-band{max-width:660px;margin:0 auto;text-align:center}" +
  P +
  ".rd2-path-lead{font:700 11px/1.4 Arial,sans-serif!important;letter-spacing:2.4px!important;text-transform:uppercase!important;color:#d9c49a!important;margin:0 0 14px!important}" +
  P +
  "h2{font-size:clamp(27px,3.3vw,39px)!important;line-height:1.12!important;margin:0 auto 14px!important;color:#fffaf2!important}" +
  P +
  ".rd2-path-line{color:#f1efea!important;font-size:clamp(14.5px,1.15vw,17px)!important;line-height:1.6!important;margin:0 auto 28px!important;max-width:520px!important}" +
  P +
  ".rd2-path-cta{font-size:13px!important;letter-spacing:.06em!important;text-transform:uppercase!important;padding:14px 34px!important;min-height:48px!important;box-shadow:0 12px 26px rgba(4,14,26,.32)!important}" +
  P +
  ".rd2-path-cta:hover{background:#f0dbb6!important}" +
  "@media(max-width:760px){" +
  P +
  ".rd2-path-band{max-width:none}" +
  P +
  ".rd2-path-line{margin-bottom:24px!important}" +
  P +
  ".rd2-path-cta{width:100%!important;max-width:320px!important;min-height:48px!important;padding:14px 24px!important}}" +
  "</style>";

s = s.replace(oldCss, css);

// ---------------------------------------------------------------
// 3. Contact form: Reason for Inquiry -> Credit / Tax / Other select
// ---------------------------------------------------------------
const oldField =
  '<label class="dra-general-full" for="general-message">Reason for Inquiry <span aria-hidden="true">*</span><textarea id="general-message" name="message" rows="4" maxlength="1000" required placeholder="How can we help?"></textarea></label>';
if (!s.includes(oldField)) throw new Error("reason textarea not found");

const newField =
  '<label class="dra-general-full" for="general-message">Reason for Inquiry <span aria-hidden="true">*</span>' +
  '<select id="general-message" name="message" required>' +
  '<option value="" selected disabled>Select a reason</option>' +
  '<option value="Credit">Credit</option>' +
  '<option value="Tax">Tax</option>' +
  '<option value="Other">Other</option>' +
  "</select></label>";

s = s.replace(oldField, newField);

// 4. Style the select exactly like the other fields (same height/border/radius/bg/font/focus)
const oldFieldCss =
  "main#main.dra-contact-page .dra-general-fields input,main#main.dra-contact-page .dra-general-fields textarea{display:block;width:100%;min-height:44px;margin:6px 0 0;padding:11px 12px;border:1px solid #d7ccb8;border-radius:4px;background:#fff;color:#001b3d;font:400 16px/1.4 system-ui,Arial,sans-serif}";
if (!s.includes(oldFieldCss)) throw new Error("field css not found");

const newFieldCss =
  "main#main.dra-contact-page .dra-general-fields input,main#main.dra-contact-page .dra-general-fields textarea,main#main.dra-contact-page .dra-general-fields select{display:block;width:100%;min-height:44px;margin:6px 0 0;padding:11px 12px;border:1px solid #d7ccb8;border-radius:4px;background:#fff;color:#001b3d;font:400 16px/1.4 system-ui,Arial,sans-serif}" +
  "main#main.dra-contact-page .dra-general-fields select{appearance:none;-webkit-appearance:none;-moz-appearance:none;padding-right:40px;cursor:pointer;background-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 14 9%22%3E%3Cpath d=%22M1 1l6 6 6-6%22 fill=%22none%22 stroke=%22%23886832%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:right 14px center;background-size:14px 9px}" +
  "main#main.dra-contact-page .dra-general-fields select:invalid{color:#6b7280}";

s = s.replace(oldFieldCss, newFieldCss);

const oldFocus =
  "main#main.dra-contact-page .dra-general-fields :is(input,textarea):focus{outline:2px solid #92713d;outline-offset:2px}";
if (!s.includes(oldFocus)) throw new Error("focus css not found");
s = s.replace(
  oldFocus,
  "main#main.dra-contact-page .dra-general-fields :is(input,textarea,select):focus{outline:2px solid #92713d;outline-offset:2px}",
);

// ---------------------------------------------------------------
// Guards
// ---------------------------------------------------------------
if (s === before) throw new Error("no changes applied");
const pathSeg = s.slice(s.indexOf(startMark), s.indexOf(startMark) + 1200);
for (const banned of ["rd2-path-card", "rd2-path-grid", "rd2-gold-link", "rd2-guide-art", "Checklist", "checklist", "Download", "download", "Readiness Check", "readiness"])
  if (pathSeg.includes(banned)) throw new Error("leftover path content: " + banned);
if (s.includes("resource=credit-readiness-checklist")) throw new Error("dead checklist link still present");
if (s.includes("resource=tax-season-readiness-guide")) throw new Error("dead guide link still present");

fs.writeFileSync(file, s);
console.log("ok: single navy path band + Let's Connect; reason select; css bytes:", css.length);
