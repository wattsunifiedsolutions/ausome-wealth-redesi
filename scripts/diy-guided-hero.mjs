import fs from "fs";

const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

// 1. Reuse the exact ornate gold corner filigree from the "Prefer Done For You" panel.
const cornerMatch = s.match(/\.dfy-mock-corner \{[\s\S]{0,4000}?background: url\("([^"]+)"\)/);
if (!cornerMatch) throw new Error("corner filigree asset not found");
const cornerUri = cornerMatch[1];

// 2. Replace the plain hero rule with the premium navy/gold styling block.
const oldRule = ".dfy-hero{padding:clamp(38px,5.4vw,76px) 0}";
if (!s.includes(oldRule)) throw new Error("hero rule not found");

const css = [
  ".dfy-hero{position:relative;padding:clamp(38px,5.4vw,76px) 0;background:radial-gradient(ellipse at 22% 14%,#1a3a5c 0%,#0b2036 54%,#061525 100%)}",
  ".dfy-hero-frame{position:absolute;inset:clamp(8px,1.1vw,14px);border:1px solid rgba(214,175,55,.5);border-radius:clamp(10px,1.4vw,18px);box-shadow:inset 0 0 0 4px rgba(6,21,37,.45),inset 0 0 0 5px rgba(228,192,127,.22);pointer-events:none;z-index:0}",
  `.dfy-hero-corner{position:absolute;width:clamp(32px,3.6vw,52px);height:clamp(32px,3.6vw,52px);background:url("${cornerUri}") center/contain no-repeat;opacity:.92;pointer-events:none;z-index:0}`,
  ".dfy-hero-corner--tl{top:clamp(8px,1.1vw,14px);left:clamp(8px,1.1vw,14px)}",
  ".dfy-hero-corner--tr{top:clamp(8px,1.1vw,14px);right:clamp(8px,1.1vw,14px);transform:scaleX(-1)}",
  ".dfy-hero-corner--bl{bottom:clamp(8px,1.1vw,14px);left:clamp(8px,1.1vw,14px);transform:scaleY(-1)}",
  ".dfy-hero-corner--br{bottom:clamp(8px,1.1vw,14px);right:clamp(8px,1.1vw,14px);transform:scale(-1)}",
  ".dfy-hero-badge{display:inline-flex;align-items:center;gap:9px;margin:0 0 16px;padding:7px 16px;border:1px solid rgba(214,175,55,.62);border-radius:999px;background:linear-gradient(180deg,rgba(240,212,154,.18),rgba(201,154,92,.10));color:#f0d49a;font-family:Arial,sans-serif;font-size:11.5px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;line-height:1}",
  '.dfy-hero-badge:before{content:"";width:6px;height:6px;flex:none;transform:rotate(45deg);background:#e4c07f}',
  ".dfy-hero .dfy-hero-copy p{color:#f2ece1}",
  ".dfy-hero-proof{list-style:none;display:flex;flex-wrap:wrap;gap:10px 24px;margin:24px 0 0;padding:18px 0 0;border-top:1px solid rgba(214,175,55,.38)}",
  ".dfy-hero-proof li{display:flex;align-items:center;gap:9px;font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#e8dcc6;line-height:1.3}",
  '.dfy-hero-proof li:before{content:"";width:6px;height:6px;flex:none;transform:rotate(45deg);background:#e4c07f;box-shadow:0 0 0 1px rgba(228,192,127,.35)}',
  ".dfy-hero .dfy-price-card{background:radial-gradient(ellipse at 50% 0%,#12304e 0%,#0a1e33 60%,#071726 100%);border:1px solid #e2bd79;box-shadow:0 22px 48px rgba(3,10,20,.55),inset 0 1px 0 rgba(250,232,186,.35)}",
  ".dfy-hero .dfy-price-card h2{color:#fbf6ec}",
  ".dfy-hero .dfy-price{color:#f2d69d;text-shadow:0 2px 16px rgba(240,212,154,.28)}",
  ".dfy-hero .dfy-price small{color:#e9cfa0}",
  ".dfy-hero .dfy-price-card .dfy-btn{font-size:clamp(18px,4.6vw,23px);background:linear-gradient(150deg,#f6dfa6,#cfa257);border:1px solid #f6e3b5;color:#0a1f38;box-shadow:0 10px 24px rgba(0,0,0,.32)}",
  ".dfy-hero .dfy-price-card .dfy-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}",
  ".dfy-hero .dfy-price-card .dfy-small{color:#e7dcc8}",
  "@media(max-width:760px){.dfy-hero-corner{display:none}}",
  "@media(max-width:650px){.dfy-hero{padding:32px 0}.dfy-hero-badge{font-size:10.5px;letter-spacing:.18em;padding:6px 13px;margin-bottom:13px}.dfy-hero-proof{gap:8px 16px;margin-top:18px;padding-top:14px}.dfy-hero-proof li{font-size:11px;letter-spacing:.1em}}",
].join("");

s = s.replace(oldRule, css);

// 3. Rebuild the hero markup: gold badge label, proof row, single gold CTA.
const startMarker = '<section class="dfy-hero dfy-dark dfy-veins"';
const startIdx = s.indexOf(startMarker);
if (startIdx === -1) throw new Error("hero section not found");
const endIdx = s.indexOf("</section>", startIdx);
if (endIdx === -1) throw new Error("hero section end not found");

const newMarkup = [
  '<section class="dfy-hero dfy-dark dfy-veins" aria-labelledby="dfy-title">',
  '<span class="dfy-hero-frame" aria-hidden="true"></span>',
  '<span class="dfy-hero-corner dfy-hero-corner--tl" aria-hidden="true"></span>',
  '<span class="dfy-hero-corner dfy-hero-corner--tr" aria-hidden="true"></span>',
  '<span class="dfy-hero-corner dfy-hero-corner--bl" aria-hidden="true"></span>',
  '<span class="dfy-hero-corner dfy-hero-corner--br" aria-hidden="true"></span>',
  '<div class="dfy-width dfy-hero-inner"><div class="dfy-hero-copy">',
  '<span class="dfy-hero-badge">Guided Credit Repair</span>',
  '<h1 id="dfy-title" style="color:#ffffff">Let\'s work on your credit <em>together.</em></h1>',
  "<p>Monthly support from DRA — we help prepare your dispute letters, you print, sign, and mail them.</p>",
  '<ul class="dfy-hero-proof"><li>Three-bureau audit and analysis</li><li>Personalized client portal</li><li>Step by step dispute guidance</li></ul>',
  "</div>",
  '<div class="dfy-price-card">',
  '<img src="/assets/deneshia-blue-suit-hero.webp" alt="Deneshia of Down Right Ausome Wealth" style="width:100%;height:190px;object-fit:cover;object-position:center 30%;border-radius:12px;margin-bottom:14px;display:block">',
  "<h2>DIY Credit Repair Kit</h2>",
  '<p class="dfy-price">$77 <small>/ month</small></p>',
  '<a class="dfy-btn" href="#diy-kickoff">Start My Credit Repair</a>',
  '<p class="dfy-small">Credit monitoring billed separately.</p>',
  "</div></div></section>",
].join("");

s = s.slice(0, startIdx) + newMarkup + s.slice(endIdx + "</section>".length);

fs.writeFileSync(p, s);
console.log("hero rebuilt; css chars", css.length, "markup chars", newMarkup.length);
