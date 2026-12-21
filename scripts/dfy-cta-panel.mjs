import fs from "fs";

const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const oldSection =
  '<section class="dfy-light"><div class="dfy-width" style="text-align:center"><p>Prefer Done For You? <a href="/full-service-credit-repair">Ask about Done For You Credit Repair</a></p></div></section>';

if (!s.includes(oldSection)) {
  throw new Error("old section not found");
}

// --- decorative SVGs (encoded so they are safe inside a CSS url()) ---
const cornerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#d6b783" stroke-linecap="round">
<path d="M4 30V12a8 8 0 0 1 8-8h18" stroke-width="1.35"/>
<path d="M4 42V16a12 12 0 0 1 12-12h22" stroke-width=".8" opacity=".5"/>
<path d="M18 26c8 0 14-6 14-14" stroke-width="1" opacity=".85"/>
<path d="M32 12c0 4-3 7-7 7" stroke-width=".9" opacity=".55"/>
<circle cx="9" cy="9" r="1.7" fill="#d6b783" stroke="none"/>
</svg>`;

const arcsSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" fill="none" stroke="#d6b783" stroke-linecap="round">
<g opacity=".55">
<path d="M-40 420C120 300 250 180 470 118" stroke-width="1"/>
<path d="M-40 468C140 336 272 202 502 138" stroke-width=".8" opacity=".7"/>
<path d="M940 -40C780 80 650 200 430 262" stroke-width="1"/>
<path d="M940 8C760 136 630 244 400 304" stroke-width=".8" opacity=".7"/>
</g>
</svg>`;

const cornerUrl = `url("data:image/svg+xml,${encodeURIComponent(cornerSvg)}")`;
const arcsUrl = `url("data:image/svg+xml,${encodeURIComponent(arcsSvg)}")`;

const css = [
  "<style>",
  ".dfy-dfy{position:relative;background:#f7efe2;padding:clamp(24px,3.6vw,52px) 0}",
  ".dfy-dfy-panel{position:relative;isolation:isolate;max-width:900px;margin:0 auto;padding:clamp(30px,4.2vw,52px) clamp(20px,4vw,56px);background:#0b192c;border:1px solid #c9a86a;border-radius:16px;box-shadow:0 18px 44px rgba(11,25,44,.2);text-align:center;overflow:hidden;color:#f7f1e6}",
  '.dfy-dfy-panel:before{content:"";position:absolute;inset:7px;border:1px solid rgba(214,183,131,.5);border-radius:10px;pointer-events:none}',
  `.dfy-dfy-arcs{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.42;background:${arcsUrl} center/cover no-repeat}`,
  `.dfy-dfy-corner{position:absolute;width:clamp(34px,6vw,58px);height:clamp(34px,6vw,58px);background:${cornerUrl} center/contain no-repeat;pointer-events:none;opacity:.92}`,
  ".dfy-dfy-corner--tl{top:14px;left:14px}",
  ".dfy-dfy-corner--tr{top:14px;right:14px;transform:rotate(90deg)}",
  ".dfy-dfy-corner--br{bottom:14px;right:14px;transform:rotate(180deg)}",
  ".dfy-dfy-corner--bl{bottom:14px;left:14px;transform:rotate(270deg)}",
  ".dfy-dfy-eyebrow{font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:#d6b783;margin:0 0 12px}",
  ".dfy-dfy-panel h2{font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,3.6vw,46px);line-height:1.08;letter-spacing:-.02em;color:#f9f4ea;margin:0}",
  ".dfy-dfy-rule{display:flex;align-items:center;justify-content:center;gap:10px;max-width:240px;margin:18px auto 16px}",
  '.dfy-dfy-rule:before,.dfy-dfy-rule:after{content:"";flex:1;height:1px}',
  ".dfy-dfy-rule:before{background:linear-gradient(90deg,rgba(214,183,131,0),#c9a86a)}",
  ".dfy-dfy-rule:after{background:linear-gradient(90deg,#c9a86a,rgba(214,183,131,0))}",
  ".dfy-dfy-rule i{width:7px;height:7px;flex:none;transform:rotate(45deg);border:1px solid #d6b783;background:rgba(214,183,131,.4)}",
  ".dfy-dfy-copy{max-width:560px;margin:0 auto;color:#efe4d2;font-size:clamp(15px,1.5vw,18px);line-height:1.6}",
  ".dfy-dfy-copy a{color:#e8cfa0;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}",
  ".dfy-dfy-copy a:hover{color:#f6e6c8}",
  ".dfy-dfy-actions{display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;margin-top:26px}",
  ".dfy-dfy-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:13px 26px;border-radius:8px;font-family:Arial,sans-serif;font-weight:700;font-size:16px;letter-spacing:.02em;text-decoration:none;box-sizing:border-box;transition:transform .2s,filter .2s,background .2s,color .2s,box-shadow .2s,border-color .2s}",
  ".dfy-dfy-btn--gold{background:linear-gradient(120deg,#f0d39c,#ce9d54);color:#0b192c;border:1px solid #e4c184;box-shadow:0 6px 16px rgba(0,0,0,.24)}",
  ".dfy-dfy-btn--gold:hover{filter:brightness(1.07);transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.3)}",
  ".dfy-dfy-btn--outline{background:transparent;color:#f7f1e6;border:1px solid #d6b783}",
  ".dfy-dfy-btn--outline:hover{background:rgba(214,183,131,.14);border-color:#e8d5a8;transform:translateY(-2px)}",
  ".dfy-dfy-btn:focus-visible{outline:3px solid #d6b783;outline-offset:3px}",
  "@media(max-width:600px){.dfy-dfy-actions{flex-direction:column;gap:12px;align-items:stretch}.dfy-dfy-btn{width:100%}.dfy-dfy-corner{width:34px;height:34px}.dfy-dfy-corner--tl,.dfy-dfy-corner--tr{top:10px}.dfy-dfy-corner--tl,.dfy-dfy-corner--bl{left:10px}.dfy-dfy-corner--tr,.dfy-dfy-corner--br{right:10px}.dfy-dfy-corner--bl,.dfy-dfy-corner--br{bottom:10px}}",
  "</style>",
].join("\\n");

const newSection = [
  css,
  '<section class="dfy-dfy" aria-labelledby="dfy-dfy-title"><div class="dfy-width"><div class="dfy-dfy-panel">',
  '<span class="dfy-dfy-arcs" aria-hidden="true"></span>',
  '<span class="dfy-dfy-corner dfy-dfy-corner--tl" aria-hidden="true"></span>',
  '<span class="dfy-dfy-corner dfy-dfy-corner--tr" aria-hidden="true"></span>',
  '<span class="dfy-dfy-corner dfy-dfy-corner--bl" aria-hidden="true"></span>',
  '<span class="dfy-dfy-corner dfy-dfy-corner--br" aria-hidden="true"></span>',
  '<p class="dfy-dfy-eyebrow">Done For You Credit Repair</p>',
  '<h2 id="dfy-dfy-title">Prefer Done For You?</h2>',
  '<div class="dfy-dfy-rule" aria-hidden="true"><i></i></div>',
  '<p class="dfy-dfy-copy">Want us to handle more of the process for you? Ask about our <a href="/full-service-credit-repair">Done For You Credit Repair</a> service and we will walk you through your options.</p>',
  '<div class="dfy-dfy-actions"><a class="dfy-dfy-btn dfy-dfy-btn--gold" href="#diy-kickoff">Get Started Today</a><a class="dfy-dfy-btn dfy-dfy-btn--outline" href="/book-a-consultation">Book Consultation</a></div>',
  "</div></div></section>",
].join("");

s = s.replace(oldSection, newSection);
fs.writeFileSync(p, s);
console.log("replaced ok");
