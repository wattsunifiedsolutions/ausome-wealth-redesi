import ts from "typescript";
import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");
const sf = ts.createSourceFile(FILE, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

let entry = null;
function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const name = node.name.getText(sf).replace(/^["']|["']$/g, "");
    if (name === "credit-repair") entry = node;
  }
  ts.forEachChild(node, visit);
}
visit(sf);
if (!entry) throw new Error("credit-repair entry not found");

let htmlNode = null;
for (const p of entry.initializer.properties) {
  if (ts.isPropertyAssignment(p) && p.name.getText(sf).replace(/^["']|["']$/g, "") === "html") {
    htmlNode = p.initializer;
  }
}
if (!htmlNode) throw new Error("html property not found");
if (!ts.isStringLiteral(htmlNode) && !ts.isNoSubstitutionTemplateLiteral(htmlNode))
  throw new Error("html is not a literal");

let html = htmlNode.text;

function once(oldStr, newStr, label) {
  const count = html.split(oldStr).length - 1;
  if (count !== 1) throw new Error(`[${label}] expected 1 match, found ${count}`);
  html = html.replace(oldStr, () => newStr);
}

/* 1. Hero: navy readable panel, subcopy, gold primary + outline secondary. */
once(
  '<div class="dcf-hero-copy"><p class="dcf-kicker">Credit Repair</p><h1>Your next move<em>starts with your credit.</em></h1><div class="dcf-actions"><a href="#credit-plans" class="dcf-btn">Compare Plans</a></div></div>',
  '<div class="dcf-hero-copy"><p class="dcf-kicker">Credit Repair</p><h1>Your next move<em>starts with your credit.</em></h1><p class="dcf-hero-sub">Understand your credit report and take your next step with confidence.</p><div class="dcf-actions"><a href="/book-a-consultation" class="dcf-btn">Book Your Consultation</a><a href="#credit-plans" class="dcf-btn dcf-outline">Compare Plans</a></div></div>',
  "hero copy",
);

/* 2. Slim trust strip built only from facts already on the site. */
once(
  '<div class="dcf-hero-strip"><div class="dcf-width">Understand your credit report and take your next step with confidence.</div></div>',
  '<div class="dcf-trust"><div class="dcf-width"><ul class="dcf-trust-list"><li><span class="dcf-trust-ico" aria-hidden="true">&#9670;</span>Buford, GA and virtually</li><li><span class="dcf-trust-ico" aria-hidden="true">&#9670;</span>Confirm current fees and billing terms before enrollment</li><li><span class="dcf-trust-ico" aria-hidden="true">&#9670;</span>Credit monitoring billed separately</li><li><span class="dcf-trust-ico" aria-hidden="true">&#9670;</span><a href="tel:+14705161141">470-516-1141</a></li></ul></div></div>',
  "trust strip",
);

/* 3. Gold eyebrow on the proof section. */
once(
  '<h2>Real Clients. <em>Real Progress.</em></h2>',
  '<p class="dcf-kicker">Client Results</p><h2>Real Clients. <em>Real Progress.</em></h2>',
  "proof eyebrow",
);

/* 4. Move the existing three enrollment steps into their own process section
      placed BEFORE the packages section. */
const stepsBlock =
  '<v class="dcf-steps"><h3>What happens after you enroll?</h3><div class="dcf-step-grid"><div class="dcf-step"><strong>1. Set up your account</strong><p>Follow the instructions for credit monitoring and complete your secure intake with the issues you want to address.</p></div><div class="dcf-step"><strong>2. We review and prepare</strong><p>DRA reviews your reports, prepares disputes for items that warrant follow-up, and handles mailing for full-service clients.</p></div><div class="dcf-step"><strong>3. Follow the updates</strong><p>Check your portal for progress and see which items are pending.</p></div></div></div>';

const processSection =
  '<section class="dcf-process" id="how-it-works"><div class="dcf-width"><div class="dcf-head"><p class="dcf-kicker">Our Process</p><h2>What happens after you enroll?</h2></div><div class="dcf-step-grid"><div class="dcf-step"><strong>1. Set up your account</strong><p>Follow the instructions for credit monitoring and complete your secure intake with the issues you want to address.</p></div><div class="dcf-step"><strong>2. We review and prepare</strong><p>DRA reviews your reports, prepares disputes for items that warrant follow-up, and handles mailing for full-service clients.</p></div><div class="dcf-step"><strong>3. Follow the updates</strong><p>Check your portal for progress and see which items are pending.</p></div></div></div></section>';

once('<section class="dcf-plans" id="credit-plans">', processSection + '<section class="dcf-plans" id="credit-plans">', "process insert");

/* 5. Replace the in-packages steps block with the repeated primary CTA. */
once(
  stepsBlock,
  '<div class="dcf-cta-row"><a class="dcf-btn" href="/book-a-consultation">Book Your Consultation</a></div>',
  "packages cta",
);

/* 6. FAQ section (existing facts only) before the final CTA, closing with the
      same primary CTA. */
const faqSection =
  '<section class="dcf-faq" id="credit-faq"><div class="dcf-width"><div class="dcf-head"><p class="dcf-kicker">FAQ</p><h2>Frequently Asked Questions</h2></div><div class="dcf-faq-list">' +
  '<details class="dcf-faq-item"><summary>What does it cost to enroll?</summary><div class="dcf-faq-body">Prestige begins with a $187 initial investment and a $167 monthly investment. Legacy Elite begins with $387 and $167 monthly. Alliance Partner begins with $587 and $287 monthly. Each initial investment includes $20 for credit monitoring.</div></details>' +
  '<details class="dcf-faq-item"><summary>Is credit monitoring included?</summary><div class="dcf-faq-body">Credit monitoring is outsourced through MyFreeScoreNow and billed separately as a third-party service. It is required to maintain active participation in the credit repair program.</div></details>' +
  '<details class="dcf-faq-item"><summary>Can I review the details before I pay?</summary><div class="dcf-faq-body">Confirm current fees and billing terms before enrollment. The amount due will be shown on the payment page before you pay.</div></details>' +
  '<details class="dcf-faq-item"><summary>Are results guaranteed?</summary><div class="dcf-faq-body">No outcome, score increase, or approval is guaranteed.</div></details>' +
  '</div><div class="dcf-cta-row"><a class="dcf-btn" href="/book-a-consultation">Book Your Consultation</a></div></div></section>';

once('<section class="dcf-consult" id="credit-consultation"', faqSection + '<section class="dcf-consult" id="credit-consultation"', "faq insert");

/* 7. Scoped polish CSS, appended last so it wins. */
const css = `<style>
#main.dra-credit-funnel .dcf-hero{min-height:clamp(440px,52vw,600px)}
#main.dra-credit-funnel .dcf-hero-copy{max-width:min(620px,56%);background:linear-gradient(158deg,#0d2137f7,#08182bfa);border:1px solid #c2a166;border-radius:18px;padding:clamp(22px,2.6vw,36px);box-shadow:0 26px 64px #04101e73}
#main.dra-credit-funnel .dcf-hero-copy .dcf-kicker{color:#e3b876;margin-bottom:10px!important}
#main.dra-credit-funnel .dcf-hero-copy h1{color:#fff}
#main.dra-credit-funnel .dcf-hero-copy h1 em{color:#e3b876}
#main.dra-credit-funnel .dcf-hero-copy .dcf-hero-sub{max-width:46ch;margin:16px 0 24px;color:#f3f2ef;font-size:clamp(16px,1.35vw,18px);line-height:1.55}
#main.dra-credit-funnel .dcf-hero .dcf-actions{gap:12px;flex-wrap:wrap}
#main.dra-credit-funnel .dcf-hero .dcf-actions .dcf-btn{min-height:48px;padding:13px 24px;font-size:15px;justify-content:center}
#main.dra-credit-funnel .dcf-hero .dcf-actions .dcf-outline{background:transparent;color:#f8f6f1;border:1.5px solid #e3b876}
#main.dra-credit-funnel .dcf-hero .dcf-actions .dcf-outline:hover{background:#e3b8761f;filter:none;transform:none}
#main.dra-credit-funnel .dcf-trust{background:#0b1c30;color:#f4f0e9;border-top:1px solid #c2a16666;border-bottom:1px solid #c2a16666;padding:15px 0}
#main.dra-credit-funnel .dcf-trust-list{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 30px;list-style:none;margin:0;padding:0;font-size:clamp(12.5px,1.15vw,14px);line-height:1.4}
#main.dra-credit-funnel .dcf-trust-list li{display:flex;align-items:center;gap:8px}
#main.dra-credit-funnel .dcf-trust-ico{color:#e3b876;font-size:9px;line-height:1}
#main.dra-credit-funnel .dcf-trust-list a{color:#e9c78b;font-weight:700;text-decoration:none}
#main.dra-credit-funnel .dcf-trust-list a:hover{text-decoration:underline;text-underline-offset:3px}
#main.dra-credit-funnel .dcf-process{padding:clamp(34px,4.4vw,58px) 0;background:#fff;color:#17283a;border-top:1px solid #e6dccb;scroll-margin-top:96px}
#main.dra-credit-funnel .dcf-process .dcf-step-grid{gap:clamp(16px,2.4vw,28px);margin-top:4px}
#main.dra-credit-funnel .dcf-process .dcf-step{background:#f8f6f1;border:1px solid #e2d7c5;border-top:3px solid #b58b4d;border-radius:14px;padding:24px 22px 20px;box-shadow:0 8px 20px #1020380f;transition:transform .2s ease,box-shadow .2s ease}
#main.dra-credit-funnel .dcf-process .dcf-step:hover{transform:translateY(-3px);box-shadow:0 16px 34px #1020381f}
#main.dra-credit-funnel .dcf-process .dcf-step strong{color:#0b1c30;font-size:19px;margin-bottom:10px}
#main.dra-credit-funnel .dcf-process .dcf-step p{color:#454b54;font-size:15px;line-height:1.55;margin:0}
#main.dra-credit-funnel #credit-plans{background:linear-gradient(150deg,#fbf6ec,#efe1cb 58%,#f8f0e2);border-top:1px solid #e2d3b8}
#main.dra-credit-funnel #credit-plans .dcf-select-card{border-radius:18px;box-shadow:0 10px 26px #10203812;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
#main.dra-credit-funnel #credit-plans .dcf-select-card:hover{transform:translateY(-4px);box-shadow:0 22px 46px #10203826;border-color:#b58b4d}
#main.dra-credit-funnel #credit-plans .dcf-select-card.dcf-select-featured{background:linear-gradient(165deg,#12283f,#08182b);border:2px solid #d3ab6b;box-shadow:0 20px 46px #08182b3d}
#main.dra-credit-funnel #credit-plans .dcf-select-card.dcf-select-featured:hover{box-shadow:0 26px 58px #08182b57}
#main.dra-credit-funnel #credit-plans .dcf-select-card .dcf-btn{min-height:46px}
#main.dra-credit-funnel .dcf-cta-row{display:flex;justify-content:center;margin:26px auto 0}
#main.dra-credit-funnel .dcf-cta-row .dcf-btn{min-height:48px;padding:13px 28px;font-size:15px;justify-content:center}
#main.dra-credit-funnel .dcf-faq{padding:clamp(34px,4.4vw,58px) 0;background:#f8f6f1;color:#17283a;border-top:1px solid #e6dccb;scroll-margin-top:96px}
#main.dra-credit-funnel .dcf-faq-list{max-width:860px;margin:0 auto}
#main.dra-credit-funnel .dcf-faq-item{border-bottom:1px solid #ddcfb6}
#main.dra-credit-funnel .dcf-faq-item summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 4px;min-height:44px;cursor:pointer;list-style:none;font:700 clamp(16px,1.6vw,19px)/1.4 Georgia,'Times New Roman',serif;color:#0b1c30}
#main.dra-credit-funnel .dcf-faq-item summary::-webkit-details-marker{display:none}
#main.dra-credit-funnel .dcf-faq-item summary::after{content:"+";flex:none;display:grid;place-items:center;width:28px;height:28px;border:1px solid #b58b4d;border-radius:50%;color:#916329;font:400 18px/1 Arial,sans-serif;transition:transform .2s ease}
#main.dra-credit-funnel .dcf-faq-item[open] summary::after{transform:rotate(45deg)}
#main.dra-credit-funnel .dcf-faq-item summary:focus-visible{outline:2px solid #b58b4d;outline-offset:2px}
#main.dra-credit-funnel .dcf-faq-body{padding:0 4px 18px;font-size:15.5px;line-height:1.6;color:#3d4551}
#main.dra-credit-funnel #credit-consultation{box-shadow:inset 0 1px 0 #c2a16680}
@media(max-width:900px){
#main.dra-credit-funnel .dcf-hero-copy{max-width:min(560px,74%)}
#main.dra-credit-funnel .dcf-process .dcf-step-grid{grid-template-columns:1fr}
}
@media(max-width:650px){
#main.dra-credit-funnel .dcf-hero{padding:0}
#main.dra-credit-funnel .dcf-hero-copy{max-width:none;width:auto;margin-inline:-20px;border-radius:0;border-left:0;border-right:0;padding:22px 20px 26px;box-shadow:none}
#main.dra-credit-funnel .dcf-hero .dcf-actions{flex-direction:column;align-items:stretch;gap:10px}
#main.dra-credit-funnel .dcf-hero .dcf-actions .dcf-btn{width:100%}
#main.dra-credit-funnel .dcf-trust{padding:14px 0}
#main.dra-credit-funnel .dcf-trust-list{display:grid;grid-template-columns:1fr;justify-items:center;text-align:center;gap:6px;padding:0 20px}
#main.dra-credit-funnel .dcf-trust-list a{display:inline-flex;align-items:center;min-height:44px;padding:0 6px}
#main.dra-credit-funnel .dcf-cta-row{margin-top:22px;padding:0 20px}
#main.dra-credit-funnel .dcf-cta-row .dcf-btn{width:100%}
#main.dra-credit-funnel .dcf-faq-item summary{padding:16px 2px;font-size:16px}
#main.dra-credit-funnel .dcf-faq-body{padding:0 2px 16px;font-size:15px}
}
</style>`;
once("</main>", css + "</main>", "style append");

/* Serialize only this one literal and splice over its exact range. */
const literal = JSON.stringify(html);
const start = htmlNode.getStart(sf);
const end = htmlNode.getEnd();
const out = src.slice(0, start) + literal + src.slice(end);
fs.writeFileSync(FILE, out);
console.log("OK new html length:", html.length, "literal length:", literal.length);
