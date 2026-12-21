import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let src = fs.readFileSync(file, "utf8");

const before = src;

// 1) Markup: two confusing path links -> one premium gold "Start Here" CTA.
const oldMarkup =
  '<div class="rd2-path-links"><a class="rd2-path-link" href="/contact?reason=Credit">Credit Help</a><a class="rd2-path-link" href="/contact?reason=Tax">Tax Help</a></div>';
const newMarkup =
  '<div class="rd2-path-cta-row"><a class="rd2-btn gold rd2-path-cta" href="/contact#general-contact-form">Start Here</a></div>';
if (!src.includes(oldMarkup)) throw new Error("path links markup not found");
src = src.replace(oldMarkup, newMarkup);

// 2) Desktop CSS: drop the text-link rules, add the unified gold button.
const oldCss =
  'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-links{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 44px;margin:0 auto}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:2px 4px;font:800 16px/1.4 Arial,sans-serif!important;letter-spacing:.02em!important;color:#e8cf9a!important;background:transparent!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:4px!important;text-decoration-color:#e8cf9a!important}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-link:hover,main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-link:focus-visible{color:#f7e6c2!important;text-decoration-color:#f7e6c2!important}';
const newCss =
  'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta-row{display:flex;justify-content:center;margin:0 auto}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:15px 44px!important;font:800 15px/1.3 Arial,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase!important;text-decoration:none!important;border-radius:6px!important;background:linear-gradient(180deg,#f0d49a,#c99a5c)!important;color:#0b2340!important;-webkit-text-fill-color:#0b2340!important;border:1px solid #f6e3b5!important;box-shadow:0 10px 22px rgba(11,35,64,.22)!important;transition:filter .18s ease,transform .18s ease,box-shadow .18s ease!important}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta:hover,main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta:focus-visible{filter:brightness(1.06)!important;transform:translateY(-1px)!important;box-shadow:0 14px 28px rgba(11,35,64,.28)!important}';
if (!src.includes(oldCss)) throw new Error("desktop path-link css not found");
src = src.replace(oldCss, newCss);

// 3) Mobile CSS: same swap, full-width tappable button.
const oldMobile =
  'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-links{gap:8px 32px}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-link{min-height:48px!important;padding:2px 6px}';
const newMobile =
  'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta-row{width:100%}main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-cta{width:100%;max-width:340px;min-height:52px!important;padding:15px 24px!important;font-size:14px!important}';
if (!src.includes(oldMobile)) throw new Error("mobile path-link css not found");
src = src.replace(oldMobile, newMobile);

if (src === before) throw new Error("no changes applied");
fs.writeFileSync(file, src);

// Report
const leftovers = ["Credit Help", "Tax Help", "Let's Connect", "rd2-path-link"];
for (const term of leftovers) {
  const count = (src.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
  console.log(`${term}: ${count}`);
}
console.log("Start Here count:", (src.match(/Start Here/g) || []).length);
