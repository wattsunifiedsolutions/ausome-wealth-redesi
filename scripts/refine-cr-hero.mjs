import fs from "fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const start = s.indexOf('"credit-resources":');
const end = s.indexOf('"interior-review":');
if (start === -1 || end === -1) {
  console.error("could not locate credit-resources block");
  process.exit(1);
}
let block = s.slice(start, end);

// 1. HERO: add "CREDIT RESOURCES" gold label above the headline.
const oldHeroCopy =
  '<div class=\\"cr-client-copy\\"><h1 id=\\"credit-title\\">Take Control of Your Credit <em>On Your Terms.</em></h1>';
const newHeroCopy =
  '<div class=\\"cr-client-copy\\"><span class=\\"cr-client-eyebrow\\">CREDIT RESOURCES</span><h1 id=\\"credit-title\\">Take Control of Your Credit <em>On Your Terms.</em></h1>';
if (!block.includes(oldHeroCopy)) {
  console.error("hero copy anchor not found");
  process.exit(1);
}
block = block.replace(oldHeroCopy, newHeroCopy);

// Add eyebrow CSS after the .cr-client-copy p rule.
const copyRuleAnchor = ".cr-client-copy p{max-width:37ch;margin:18px 0}";
const eyebrowCss =
  ".cr-client-copy .cr-client-eyebrow{display:block;color:var(--client-gold);letter-spacing:3px;font:700 13px/1 Montserrat,Arial,sans-serif;text-transform:uppercase;margin:0 0 14px}";
if (!block.includes(copyRuleAnchor)) {
  console.error("cr-client-copy p anchor not found");
  process.exit(1);
}
block = block.replace(copyRuleAnchor, copyRuleAnchor + "\\n" + eyebrowCss);

// 2. HERO BUTTON: add --hero variant (gold bg, navy text, thin navy border) for contrast on navy.
const oldHeroBtn =
  '<a class=\\"cr-client-button\\" href=\\"#credit-pathways\\">Explore Credit Services <span aria-hidden=\\"true\\">→</span></a>';
const newHeroBtn =
  '<a class=\\"cr-client-button cr-client-button--hero\\" href=\\"#credit-pathways\\">Explore Credit Services <span aria-hidden=\\"true\\">→</span></a>';
if (!block.includes(oldHeroBtn)) {
  console.error("hero button anchor not found");
  process.exit(1);
}
block = block.replace(oldHeroBtn, newHeroBtn);

const btnAnchor = ".credit-services a.cr-client-button:hover{background:#edcea0}";
const heroBtnCss =
  ".credit-services a.cr-client-button--hero{background:var(--client-gold);color:#0b192e;border:1.5px solid #0b192e;box-shadow:0 2px 10px rgba(0,0,0,.25)}.credit-services a.cr-client-button--hero:hover{background:#edcea0;border-color:#0b192e}";
if (!block.includes(btnAnchor)) {
  console.error("button hover anchor not found");
  process.exit(1);
}
block = block.replace(btnAnchor, btnAnchor + "\\n" + heroBtnCss);

// 3. RESOURCE LIBRARY: turn Credit FAQs + IRS Tax FAQs links into cards.
const oldLinks =
  '<div class=\\"cr-client-links\\"><a href=\\"/faqs.html\\">Credit FAQs</a><a href=\\"https://www.irs.gov/faqs\\" target=\\"_blank\\" rel=\\"noopener\\">IRS Tax FAQs</a></div>';
const newLinks =
  '<div class=\\"cr-client-links\\"><a class=\\"cr-client-link-card\\" href=\\"/faqs.html\\"><span class=\\"cr-client-link-title\\">Credit FAQs</span><span class=\\"cr-client-link-desc\\">Answers to common credit questions.</span></a><a class=\\"cr-client-link-card\\" href=\\"https://www.irs.gov/faqs\\" target=\\"_blank\\" rel=\\"noopener\\"><span class=\\"cr-client-link-title\\">IRS Tax FAQs</span><span class=\\"cr-client-link-desc\\">Official IRS frequently asked questions.</span></a></div>';
if (!block.includes(oldLinks)) {
  console.error("resource links anchor not found");
  process.exit(1);
}
block = block.replace(oldLinks, newLinks);

// Replace flat .cr-client-links CSS with card styling (no content:"..." pseudo to avoid escape issues).
const oldLinksCss =
  ".cr-client-links{display:flex;justify-content:center;flex-wrap:wrap;gap:5px 15px;margin-top:9px}\\n.cr-client-links a{color:#f7e5c7;font-size:13px}";
const newLinksCss =
  ".cr-client-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:16px}.cr-client-links a.cr-client-link-card{display:flex;flex-direction:column;gap:4px;padding:16px 18px;background:rgba(255,255,255,.06);border:1px solid var(--client-gold);border-radius:8px;color:#fff;text-decoration:none;text-align:left;transition:background-color .25s ease,border-color .25s ease}.cr-client-links a.cr-client-link-card:hover{background:rgba(214,183,131,.16);border-color:#edcea0}.cr-client-links .cr-client-link-title{font:700 15px/1.2 Montserrat,Arial,sans-serif;color:#fff}.cr-client-links .cr-client-link-desc{font:400 12.5px/1.4 Montserrat,Arial,sans-serif;color:#e9dcc4}@media(max-width:560px){.cr-client-links{grid-template-columns:1fr}}";
if (!block.includes(oldLinksCss)) {
  console.error("links css anchor not found");
  process.exit(1);
}
block = block.replace(oldLinksCss, newLinksCss);

// Write back.
s = s.slice(0, start) + block + s.slice(end);
fs.writeFileSync(file, s, "utf8");

const verify = fs.readFileSync(file, "utf8").slice(start, start + (end - start));
console.log("eyebrow present:", verify.includes("CREDIT RESOURCES"));
console.log("hero btn class present:", verify.includes("cr-client-button--hero"));
console.log("link cards present:", verify.includes("cr-client-link-card"));
console.log("link card css present:", verify.includes(".cr-client-links a.cr-client-link-card"));
console.log("Let's Talk gold rule intact:", verify.includes("a.dra-nav-cta{color:#D6C08F"));
console.log("nav intact:", verify.includes("Let\\'s Talk"));
console.log("hero photo intact:", verify.includes("03bb9aa2-382c-4008-9175-0519ecb41851.webp"));
