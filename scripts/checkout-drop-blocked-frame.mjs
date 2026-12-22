// /credit-checkout: the funnel payment page sends `X-Frame-Options: SAMEORIGIN`
// (and a bot challenge), so the embedded iframe can never render — it showed as
// a ~2,900px blank white block under the CTA. Replace it with a "what happens
// next" panel built only from facts already on the page, and keep the gold
// "Continue to Secure Checkout" button as the single path to payment.
import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = fs.readFileSync(FILE, "utf8");

const edits = [];

function replaceOnce(from, to, label) {
  const i = src.indexOf(from);
  if (i === -1) throw new Error("missing: " + label);
  if (src.indexOf(from, i + 1) !== -1) throw new Error("not unique: " + label);
  src = src.slice(0, i) + to + src.slice(i + from.length);
  edits.push(label);
}

// 1. Dead iframe CSS (base rule + order rule).
replaceOnce(
  "#main.cc-page .cc-frame-wrap{order:3}#main.cc-page .cc-frame{display:block;width:100%;height:2924px;min-height:0;margin:-138px 0 0;padding:0;border:0;background:#fff}",
  "#main.cc-page .cc-next{order:3}",
  "base frame css",
);

// 2. Dead iframe CSS inside the mobile media query.
replaceOnce("#main.cc-page .cc-frame{height:3340px;margin-top:-138px}", "", "mobile frame css");

// 3. The blocked iframe itself -> what-happens-next panel.
replaceOnce(
  '<div class="cc-frame-wrap" style="overflow:hidden;background:#f7f1df"><iframe id="cc-checkout" class="cc-frame" src="https://funnel.downrightausomewealth.com/payment-page" title="Secure credit checkout" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allow="payment"></iframe></div>',
  '<section class="cc-next" aria-label="What happens next"><style>#main.cc-page .cc-next{padding:34px 24px 46px;background:#fffdf7;border-top:1px solid rgba(154,123,45,.28)}#main.cc-page .cc-next-inner{max-width:760px;margin:0 auto}#main.cc-page .cc-next h2{font-family:Georgia,\'Times New Roman\',serif;font-size:clamp(22px,3vw,30px);line-height:1.15;margin:0;color:#13243d;text-align:center}#main.cc-page .cc-next-rule{width:64px;height:3px;border-radius:999px;margin:14px auto 24px;background:linear-gradient(90deg,transparent,#c99a5c,#f0d49a,#c99a5c,transparent)}#main.cc-page .cc-next ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}#main.cc-page .cc-next li{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;background:#fff;border:1px solid rgba(154,123,45,.32);border-radius:8px;padding:14px 16px;box-shadow:0 6px 18px rgba(154,123,45,.1)}#main.cc-page .cc-next li span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;color:#0b2340;background:linear-gradient(180deg,#f0d49a,#c99a5c);border:1px solid #f6e3b5}#main.cc-page .cc-next strong{display:block;font-size:15px;color:#13243d;margin-bottom:2px}#main.cc-page .cc-next p{margin:0;font-size:14px;line-height:1.5;color:#43536a}@media(max-width:640px){#main.cc-page .cc-next{padding:26px 16px 34px}}</style><div class="cc-next-inner"><h2>What happens next</h2><div class="cc-next-rule"></div><ol><li><span>1</span><div><strong>Payment</strong><p>Review and confirm your package on the secure checkout page.</p></div></li><li><span>2</span><div><strong>Onboarding</strong><p>Complete your secure onboarding form so we have your details.</p></div></li><li><span>3</span><div><strong>Contract</strong><p>Sign your service agreement to activate your program.</p></div></li><li><span>4</span><div><strong>Monitoring</strong><p>We send your monitoring link after your contract. Monitoring is $20/mo, billed separately.</p></div></li><li><span>5</span><div><strong>Registration</strong><p>We complete your program registration.</p></div></li></ol></div></section>',
  "frame -> next panel",
);

// 4. The CTA note pointed at the removed embed.
replaceOnce(
  '<span class="cc-cta-note">Opens in a new tab. If the checkout below does not appear, use this button.</span>',
  '<span class="cc-cta-note">Opens our secure checkout page in a new tab.</span>',
  "cta note",
);

fs.writeFileSync(FILE, src);
console.log("patched:", edits.join(" | "));
