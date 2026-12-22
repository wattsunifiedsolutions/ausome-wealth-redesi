import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

const css = [
  ".tme2-sched{background:#FBF8F1;padding:clamp(44px,6vw,72px) 24px;border-top:1px solid #EAE3D5;position:relative;overflow:hidden;text-align:center}",
  '.tme2-sched::before{content:"";position:absolute;top:0;left:0;width:110px;height:110px;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.28) 49%,rgba(184,146,74,.28) 51%,transparent 51%);pointer-events:none}',
  '.tme2-sched::after{content:"";position:absolute;bottom:0;right:0;width:110px;height:110px;background:linear-gradient(135deg,transparent 49%,rgba(184,146,74,.28) 49%,rgba(184,146,74,.28) 51%,transparent 51%);pointer-events:none}',
  ".tme2-sched-inner{position:relative;z-index:1;max-width:1000px;margin:0 auto}",
  ".tme2-sched-eyebrow{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#B8924A;margin:0 0 12px;display:inline-flex;align-items:center;gap:10px}",
  '.tme2-sched-eyebrow::before,.tme2-sched-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}',
  '.tme2-sched-h{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.9rem,3vw,2.6rem);line-height:1.15;color:#0B192C;margin:0 0 12px;font-weight:700}',
  ".tme2-sched-sub{font-size:15px;line-height:1.6;color:#475569;max-width:660px;margin:0 auto 22px}",
  ".tme2-trust{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;margin:0 auto 30px;max-width:900px}",
  ".tme2-trust-item{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#0B192C}",
  ".tme2-trust-item .d{color:#B8924A;font-size:8px;line-height:1}",
  ".tme2-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:0 auto 34px;max-width:960px;text-align:left}",
  ".tme2-step{background:#fff;border:1px solid rgba(184,146,74,.34);border-radius:14px;padding:20px 20px 18px;box-shadow:0 6px 18px rgba(11,25,44,.05)}",
  ".tme2-step-num{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;background:linear-gradient(135deg,#E6CA92,#B89657);color:#0B192C;font-weight:700;font-size:13px;margin:0 0 10px}",
  '.tme2-step h3{font-family:"Noto Serif Display",Georgia,serif;font-size:17px;line-height:1.25;color:#0B192C;margin:0 0 6px;font-weight:700}',
  ".tme2-step p{font-size:13.5px;line-height:1.5;color:#475569;margin:0}",
  ".tme2-cal-card{background:#fff;border:1px solid rgba(184,146,74,.45);border-radius:18px;box-shadow:0 18px 44px rgba(11,25,44,.1);padding:14px;max-width:960px;margin:0 auto}",
  ".tme2-cal-card iframe{display:block;width:100%;border:none;border-radius:12px;min-height:700px;background:#fff}",
  ".tme2-sched-note{font-size:13px;color:#475569;margin:18px 0 0}",
  ".tme2-sched-note a{color:#B8924A;font-weight:700;text-decoration:underline}",
  "@media(max-width:860px){.tme2-steps{grid-template-columns:minmax(0,1fr)}}",
  "@media(max-width:680px){.tme2-cal-card iframe{min-height:640px}.tme2-cal-card{padding:10px;border-radius:14px}.tme2-trust{gap:8px 16px}.tme2-trust-item{font-size:12.5px}}",
  "html{scroll-behavior:smooth}#schedule{scroll-margin-top:96px}",
].join("");

const markup = [
  '<section class="tme2-sched" id="schedule"><div class="tme2-sched-inner">',
  '<div class="tme2-sched-eyebrow">BOOK YOUR CALL</div>',
  '<h2 class="tme2-sched-h">Book Your Tier 1 Mentorship Call</h2>',
  '<p class="tme2-sched-sub">A one-on-one call for new tax preparers who want to launch with the right software, training, and support behind them.</p>',
  '<div class="tme2-trust">',
  '<span class="tme2-trust-item"><span class="d">&#9670;</span>One-on-one mentorship</span>',
  '<span class="tme2-trust-item"><span class="d">&#9670;</span>Professional tax software and training</span>',
  '<span class="tme2-trust-item"><span class="d">&#9670;</span>Returns reviewed before IRS submission</span>',
  '<span class="tme2-trust-item"><span class="d">&#9670;</span>Experienced business coach</span>',
  "</div>",
  '<div class="tme2-steps">',
  '<div class="tme2-step"><span class="tme2-step-num">1</span><h3>Pick your time</h3><p>Choose a day and time that works for you in the calendar below.</p></div>',
  '<div class="tme2-step"><span class="tme2-step-num">2</span><h3>Meet 1:1 to map your launch</h3><p>We talk through your goals and the Tier 1 path to your first client returns.</p></div>',
  '<div class="tme2-step"><span class="tme2-step-num">3</span><h3>Get software, training and support</h3><p>Set up your tax software, training, and business support to prepare your first client return.</p></div>',
  "</div>",
  '<div class="tme2-cal-card">',
  '<iframe src="https://api.leadconnectorhq.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" style="width: 100%;border:none;overflow: hidden;" scrolling="no" id="Eo6P4A5bLSnnPldXZ38e"></iframe>',
  '<script src="https://link.msgsndr.com/js/form_embed.js" type="text/javascript"></script>',
  "</div>",
  '<p class="tme2-sched-note">Questions before you book? Visit the <a href="/tax-mentorship">Tax Mentorship page</a>.</p>',
  "</div></section></main>",
].join("");

const cssRe =
  /\.tme2-sched\{background:#F6F7FB[\s\S]*?@media\(max-width:680px\)\{\.tme2-iframe\{min-height:680px\}\}/;
const markupRe = /<section class="tme2-sched" id="schedule">[\s\S]*?<\/section><\/main>/;

const cssHits = src.match(new RegExp(cssRe.source, "g"));
const markupHits = src.match(new RegExp(markupRe.source, "g"));
if (!cssHits || cssHits.length !== 1) {
  console.error("css match count:", cssHits ? cssHits.length : 0);
  process.exit(1);
}
if (!markupHits || markupHits.length !== 1) {
  console.error("markup match count:", markupHits ? markupHits.length : 0);
  process.exit(1);
}

src = src.replace(cssRe, css.replace(/\$/g, "$$$$"));
src = src.replace(markupRe, markup.replace(/\$/g, "$$$$"));

fs.writeFileSync(FILE, src);
console.log("patched enroll page");
