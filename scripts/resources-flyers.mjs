import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

const HOME_FLYER =
  "https://files.leadconnectorhq.com/file/6b299b49bb74fe81e1af4314/homebuyerreadyprogram.png";
const CREDIT_FLYER =
  "https://files.leadconnectorhq.com/file/6b299810bb74fe81e1aed22a/screenshot-2026-12-21-123405.png";

// ---------- 1. Hero: CSS book pair -> the two flyers ----------
const heroOld =
  '<div class="rd2-hero-art rd2-book-scene" role="img" aria-label="Homebuyer Ready Blueprint and DIY Credit Repair Bundle book covers"><div class="rd2-book-pair" aria-hidden="true"><div class="rd2-book rd2-book-cream"><div class="rd2-book-title">HOMEBUYER<br>READY<br>BLUEPRINT<small aria-hidden="true">\u2302</small></div></div><div class="rd2-book rd2-book-navy"><div class="rd2-book-title">DIY<br>CREDIT<br>REPAIR<br>BUNDLE<small aria-hidden="true">\u25ae\u25ae\u25ae</small></div></div></div></div>';

const heroNew =
  '<div class="rd2-hero-art rd2-book-scene" role="img" aria-label="Home Buyer Ready Program and Guided Credit Repair flyers"><div class="rd2-flyer-pair" aria-hidden="true">' +
  `<img class="rd2-flyer" src="${HOME_FLYER}" alt="" width="1086" height="1448" loading="lazy" decoding="async" />` +
  `<img class="rd2-flyer" src="${CREDIT_FLYER}" alt="" width="471" height="615" loading="lazy" decoding="async" />` +
  "</div></div>";

// ---------- 2. Product card 1: Home Buyer Ready Program ----------
const p1Old =
  '<div class="rd2-cover-art" role="img" aria-label="Homebuyer Ready Blueprint cover"><div class="rd2-cover-position" aria-hidden="true"><div class="rd2-book rd2-book-cream"><div class="rd2-book-title">HOMEBUYER<br>READY<br>BLUEPRINT<small aria-hidden="true">\u2302</small></div></div></div></div><div class="rd2-product-copy"><h3>Homebuyer Ready Blueprint</h3>';

const p1New =
  '<div class="rd2-cover-art" role="img" aria-label="Home Buyer Ready Program flyer"><div class="rd2-cover-position" aria-hidden="true">' +
  `<img class="rd2-cover-img" src="${HOME_FLYER}" alt="" width="1086" height="1448" loading="lazy" decoding="async" />` +
  '</div></div><div class="rd2-product-copy"><h3>Home Buyer Ready Program</h3>';

// ---------- 3. Product card 2: Guided Credit Repair ----------
const p2Old =
  '<div class="rd2-cover-art" role="img" aria-label="DIY Credit Repair Bundle cover"><div class="rd2-cover-position" aria-hidden="true"><div class="rd2-book rd2-book-navy"><div class="rd2-book-title">DIY<br>CREDIT<br>REPAIR<br>BUNDLE<small aria-hidden="true">\u25ae\u25ae\u25ae</small></div></div></div></div><div class="rd2-product-copy"><h3>DIY Credit Repair Bundle</h3>';

const p2New =
  '<div class="rd2-cover-art" role="img" aria-label="Guided Credit Repair flyer"><div class="rd2-cover-position" aria-hidden="true">' +
  `<img class="rd2-cover-img" src="${CREDIT_FLYER}" alt="" width="471" height="615" loading="lazy" decoding="async" />` +
  '</div></div><div class="rd2-product-copy"><h3>Guided Credit Repair</h3>';

// ---------- 4. Directory card alt text ----------
const altOld =
  '<article class="dra-directory-item"><img src="https://vibe.filesafe.space/1795100135767119492/attachments/dd1fa72a-c872-49ca-93a2-1986f6e9ffc5.png" alt="The Homebuyer Ready Blueprint Program"';
const altNew =
  '<article class="dra-directory-item"><img src="https://vibe.filesafe.space/1795100135767119492/attachments/dd1fa72a-c872-49ca-93a2-1986f6e9ffc5.png" alt="Home Buyer Ready Program"';

for (const [label, oldStr] of [
  ["hero", heroOld],
  ["product-1", p1Old],
  ["product-2", p2Old],
  ["directory-alt", altOld],
]) {
  const n = s.split(oldStr).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, got ${n}`);
}

s = s.replace(heroOld, heroNew);
s = s.replace(p1Old, p1New);
s = s.replace(p2Old, p2New);
s = s.replace(altOld, altNew);

// ---------- 5. Scoped CSS for the flyer artwork ----------
const anchor = '</style><div class="rd2">';
if (s.split(anchor).length - 1 !== 1) throw new Error("anchor not unique");

const css = [
  "/* ===== Resources: flyer artwork replaces the CSS book covers (hero pair + product cards) ===== */",
  "main#main.dra-resource-directory .rd2 .rd2-flyer-pair{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:clamp(10px,1.5vw,22px);padding:clamp(14px,2.4vw,30px) clamp(12px,3vw,36px)}",
  "main#main.dra-resource-directory .rd2 .rd2-flyer{display:block;flex:0 0 auto;height:clamp(140px,17vw,250px);width:auto;max-width:46%;object-fit:contain;border-radius:6px;background:#fdfbf7;box-shadow:0 16px 34px rgba(7,20,36,.45),0 1px 0 rgba(255,255,255,.5) inset}",
  "main#main.dra-resource-directory .rd2 .rd2-cover-img{display:block;width:auto;height:auto;min-height:0;max-width:100%;max-height:clamp(150px,17vw,200px);object-fit:contain;border-radius:6px;background:#fff;box-shadow:0 10px 22px rgba(13,32,53,.18)}",
  "@media(max-width:760px){main#main.dra-resource-directory .rd2 .rd2-flyer{height:clamp(150px,40vw,200px);max-width:47%}main#main.dra-resource-directory .rd2 .rd2-cover-img{max-height:clamp(140px,40vw,180px)}}",
].join("");

s = s.replace(anchor, css + anchor);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: resources flyers swapped, css bytes:", css.length);
