import fs from "fs";
const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");
const start = src.indexOf('"credit-repair": {');
const end = src.indexOf('\n  "', start + 20);
let entry = src.slice(start, end);

// ---- 1. Replace the hero markup ----
const heroStart = entry.indexOf('<section class="dcf-hero dcf-dark">');
if (heroStart < 0) throw new Error("hero start not found");
const heroEnd = entry.indexOf("</section>", heroStart) + "</section>".length;
const oldHero = entry.slice(heroStart, heroEnd);
if (!oldHero.includes("dcf-hero-frame")) throw new Error("unexpected hero markup");

const imgSrc =
  "https://vibe.filesafe.space/1795100135767119492/attachments/32a8aff6-6dce-4a15-aa24-14b1d8cf0423.png";
const newHero =
  '<section class="dcf-hero dcf-dark dcf-hero-poster">' +
  '<div class="dcf-width">' +
  '<div class="dcf-hero-poster-inner">' +
  '<h1 class="dcf-sr-only">Build the credit you deserve</h1>' +
  '<p class="dcf-kicker">Credit Repair</p>' +
  '<div class="dcf-hero-frame">' +
  '<img src="' +
  imgSrc +
  '" alt="Build the credit you deserve - Deneshia Renee, Down Right Ausome Wealth" width="471" height="615" fetchpriority="high" decoding="async">' +
  "</div>" +
  '<div class="dcf-actions dcf-hero-poster-actions">' +
  '<a href="/book-a-consultation" class="dcf-btn">Book Your Consultation</a>' +
  '<a href="#credit-plans" class="dcf-btn dcf-outline">Compare Plans</a>' +
  "</div>" +
  "</div></div></section>";
entry = entry.slice(0, heroStart) + newHero + entry.slice(heroEnd);

// ---- 2. Append scoped CSS before the closing </style> ----
const css = `/* Poster hero: the uploaded artwork is the hero. Full image, no crop, no duplicate copy. */
#main.dra-credit-funnel .dcf-sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster{display:block;min-height:0;padding:clamp(20px,2.6vw,34px) 0 clamp(24px,3vw,38px);background:radial-gradient(ellipse at 50% 0%,#12304d,#0b1c30 62%,#081827);overflow:visible;text-align:center}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-width{width:100%;max-width:1320px}
#main.dra-credit-funnel .dcf-hero-poster-inner{display:flex;flex-direction:column;align-items:center;gap:clamp(14px,1.8vw,22px)}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-kicker{color:#e3b876!important;margin:0!important;letter-spacing:.26em}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-hero-frame{width:100%;max-width:min(500px,100%);margin:0 auto;border-radius:14px;border:1.5px solid rgba(214,183,131,.65);box-shadow:0 26px 60px rgba(0,0,0,.45),0 4px 16px rgba(0,0,0,.28);overflow:hidden;background:#fff}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-hero-frame img{display:block;width:100%;height:auto;max-height:none;aspect-ratio:471/615;object-fit:contain;object-position:center;margin:0 auto}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px;width:100%;max-width:500px;margin:0 auto}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions .dcf-btn{flex:0 1 auto;width:auto;min-height:48px;padding:13px 26px;font-size:15px;justify-content:center}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions .dcf-outline{background:transparent!important;color:#f8f6f1!important;-webkit-text-fill-color:#f8f6f1!important;border:1.5px solid #e3b876!important;box-shadow:none!important}
#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions .dcf-outline:hover{background:#e3b87626!important;filter:none;transform:none}
@media(max-width:900px){#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-hero-frame{max-width:min(440px,100%)}}
@media(max-width:650px){#main.dra-credit-funnel .dcf-hero.dcf-hero-poster{padding:0 0 22px}#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-kicker{padding:16px 20px 0}#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-hero-frame{max-width:100%;border-radius:0;border-left:0;border-right:0;border-top:0;box-shadow:none}#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions{flex-direction:column;align-items:stretch;gap:10px;max-width:none;padding:0 20px}#main.dra-credit-funnel .dcf-hero.dcf-hero-poster .dcf-actions .dcf-btn{width:100%}}
`;

const anchor = "</style></main>";
const at = entry.lastIndexOf(anchor);
if (at < 0) throw new Error("style anchor not found");
entry = entry.slice(0, at) + css.replace(/\n/g, "\\n") + entry.slice(at);

src = src.slice(0, start) + entry + src.slice(end);
fs.writeFileSync(path, src);
console.log("done; entry len", entry.length);
