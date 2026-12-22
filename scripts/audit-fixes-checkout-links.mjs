import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

/* ---------- 1. /credit-checkout: branding first + prominent CTA ---------- */
const start = s.indexOf('pages["credit-checkout"] = {');
const end = s.indexOf('pages["credit-onboarding"] = {');
if (start === -1 || end === -1) throw new Error("checkout block not found");

const FUNNEL = "https://funnel.downrightausomewealth.com/payment-page";

const css = [
  "html:has(#main.cc-page),body:has(#main.cc-page){margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;background:#fff}",
  "#main.cc-page{display:flex;flex-direction:column;width:100%;max-width:none;min-height:0;margin:0;padding:0;border:0;background:#fff;height:auto;overflow:visible}",
  "#main.cc-page .cc-hero{order:1}",
  "#main.cc-page .cc-cta{order:2}",
  "#main.cc-page .cc-frame-wrap{order:3}",
  "#main.cc-page .cc-frame{display:block;width:100%;height:2924px;min-height:0;margin:-138px 0 0;padding:0;border:0;background:#fff}",
].join("");

const heroCss = [
  ".cc-hero{position:static;border-top:3px solid #c9a45c;background:radial-gradient(900px 420px at 50% -140px,rgba(201,164,92,.22),transparent 62%),linear-gradient(180deg,#fffaf0 0%,#f7f1df 58%,#f1e6cf 100%);color:#13243d;text-align:center;padding:26px 24px 22px;border-bottom:3px solid #c9a45c;box-shadow:inset 0 1px 0 rgba(232,200,122,.35)}",
  ".cc-logo-wrap{width:360px;max-width:92vw;margin:0 auto}",
  ".cc-logo-crop{height:64px;overflow:hidden}",
  ".cc-hero-logo{display:block;height:96px;width:auto;margin:0 auto}",
  ".cc-logo-text{color:#13243d;font-size:12px;font-weight:700;letter-spacing:.28em;margin-top:2px;text-indent:.28em;white-space:nowrap}",
  ".cc-eyebrow{margin-top:14px;color:#9a7b2d;font-size:12px;font-weight:700;letter-spacing:.28em}",
  ".cc-hero h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,4.5vw,46px);line-height:1.08;margin:10px auto;color:#13243d}",
  ".cc-hero p{max-width:760px;margin:0 auto;color:#43536a;font-size:16px;line-height:1.55}",
  ".cc-steps{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;list-style:none;padding:0;margin:18px auto 0;max-width:980px}",
  ".cc-steps li{display:flex;align-items:center;gap:8px;background:#fffdf7;border:1px solid rgba(154,123,45,.45);border-radius:999px;padding:8px 14px 8px 8px;font-size:14px;font-weight:600;color:#13243d;box-shadow:0 6px 18px rgba(154,123,45,.12)}",
  ".cc-steps li span{width:26px;height:26px;border-radius:50%;border:1px solid #9a7b2d;color:#9a7b2d;display:grid;place-items:center;font-size:13px;font-weight:700}",
  ".cc-steps li.is-active{background:linear-gradient(180deg,#e8c87a,#c9a45c);color:#13243d;border-color:transparent}",
  ".cc-steps li.is-active span{background:#13243d;color:#e8c87a;border-color:#13243d}",
  ".cc-trust{margin:16px auto 0;max-width:980px;display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;color:#43536a;font-size:14px;line-height:1.5}",
  ".cc-dot{color:#c9a45c}",
  // CTA panel between the branding and the embedded checkout.
  ".cc-cta{background:#fffdf7;border-bottom:1px solid rgba(154,123,45,.35);padding:22px 20px 24px;text-align:center}",
  ".cc-cta p{margin:0 auto 14px;max-width:640px;color:#43536a;font-size:15px;line-height:1.55}",
  ".cc-cta-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:14px 34px;border-radius:6px;background:linear-gradient(180deg,#f0d49a,#c99a5c);color:#0b2340;font-weight:800;font-size:14px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;border:1px solid #f6e3b5;box-shadow:0 10px 24px rgba(154,123,45,.28)}",
  ".cc-cta-btn:hover,.cc-cta-btn:focus-visible{background:linear-gradient(180deg,#f7dfae,#d3a668)}",
  ".cc-cta-note{display:block;margin:12px auto 0;color:#6b7a8f;font-size:12.5px;line-height:1.5;max-width:560px}",
  "@media(max-width:760px){.cc-hero{padding:20px 16px 18px}.cc-steps{gap:6px}.cc-steps li{padding:6px 11px 6px 6px;font-size:12.5px}.cc-steps li span{width:22px;height:22px;font-size:11px}.cc-trust{flex-direction:column;gap:2px;margin-top:12px;font-size:12px;line-height:1.35}.cc-dot{display:none}.cc-cta{padding:18px 16px 20px}.cc-cta-btn{width:100%;max-width:420px;min-height:50px;padding:13px 20px;font-size:13px}#main.cc-page .cc-frame{height:3340px;margin-top:-138px}}",
].join("");

const html = [
  `<main id="main" class="cc-page">`,
  `<style>${css}</style>`,
  `<section class="cc-hero" aria-label="Secure credit restoration enrollment">`,
  `<style>${heroCss}</style>`,
  `<div class="cc-logo-wrap"><div class="cc-logo-crop"><img class="cc-hero-logo" src="/assets/dra-nav-logo.webp" alt="DRA"></div><div class="cc-logo-text">TAX &amp; FINANCIAL SOLUTIONS</div></div>`,
  `<div class="cc-eyebrow">DRA CREDIT RESTORATION · SECURE ENROLLMENT</div>`,
  `<h1>Stronger credit starts here.</h1>`,
  `<p>Review your package and every detail before payment is completed.</p>`,
  `<ol class="cc-steps"><li class="is-active"><span>1</span>Payment</li><li><span>2</span>Onboarding</li><li><span>3</span>Contract</li><li><span>4</span>Monitoring</li><li><span>5</span>Registration</li></ol>`,
  `<div class="cc-trust"><span>🔒 Secure checkout · Authorize.net</span><span class="cc-dot">•</span><span><strong>Monitoring $20/mo:</strong> billed separately via secure portal after enrollment — link sent after contract.</span></div>`,
  `</section>`,
  `<div class="cc-cta"><p>Your secure checkout opens on our encrypted payment page. Nothing is charged until you review and confirm your package.</p><a class="cc-cta-btn" id="cc-continue" href="${FUNNEL}" target="_blank" rel="noopener noreferrer">Continue to Secure Checkout</a><span class="cc-cta-note">Opens in a new tab. If the checkout below does not appear, use this button.</span></div>`,
  `<div class="cc-frame-wrap" style="overflow:hidden;background:#f7f1df"><iframe id="cc-checkout" class="cc-frame" src="${FUNNEL}" title="Secure credit checkout" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allow="payment"></iframe></div>`,
  `</main>`,
].join("");

const block = `pages["credit-checkout"] = {
  title: "Credit Restoration Enrollment | Down Right Ausome Wealth",
  css: "/styles.css",
  html: \`${html}\`,
};
`;
s = s.slice(0, start) + block + s.slice(end);

/* ---------- 2. Small link fixes ---------- */
const fixes = [
  // /faqs redirects to /faq and drops the hash; the real anchor is #faqs-tax.
  ['href="/faqs#tax-mentorship"', 'href="/faq#faqs-tax"'],
  // Resources footer: "Contact" must point at the contact page, not About.
  ['<a href="/about">Contact</a>', '<a href="/contact">Contact</a>'],
  // Resources "Credit Repair Guides" card linked to itself.
  [
    '<h3>Credit Repair Guides</h3><p>Understand your credit and explore your options.</p><a href="/resources">Explore Resources</a>',
    '<h3>Credit Repair Guides</h3><p>Understand your credit and explore your options.</p><a href="/credit-repair">Explore Credit Repair</a>',
  ],
];
for (const [from, to] of fixes) {
  if (!s.includes(from)) throw new Error("fix target not found: " + from);
  s = s.split(from).join(to);
}

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("checkout rebuilt + 3 link fixes applied");
