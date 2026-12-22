import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let content = fs.readFileSync(file, "utf8");

const startKey = "\"tax-mentorship-enroll\": {";
const nextKey = "\n  \"tax-waitlist\": {";

const startIdx = content.indexOf(startKey);
const nextIdx = content.indexOf(nextKey, startIdx);

if (startIdx === -1 || nextIdx === -1) {
  console.error("Could not find start or next key", { startIdx, nextIdx });
  process.exit(1);
}

const html = `<style>
.tme2-page{background:#FBF8F1;color:#1E293B;font-family:system-ui,-apple-system,sans-serif;line-height:1.55;overflow-x:hidden;margin:0;padding:0}
.tme2-wrap{max-width:1140px;margin:0 auto;padding:0 24px}
.tme2-serif{font-family:"Noto Serif Display",Georgia,serif}
.tme2-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B8924A;margin:0 0 10px;display:inline-flex;align-items:center;gap:10px}
.tme2-eyebrow::before,.tme2-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}
.tme2-eyebrow .dia{color:#B8924A;font-size:7px}
.tme2-h1{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.85rem,3vw,2.35rem);line-height:1.15;color:#0B192C;margin:0 0 8px;font-weight:700}
.tme2-body{font-size:15px;line-height:1.5;color:#334155;max-width:640px;margin:12px auto 22px}
.tme2-pill{display:inline-flex;align-items:center;gap:8px;background:#0B192C;color:#FBF9F5;font-weight:700;font-size:.9rem;padding:12px 26px;border-radius:999px;text-decoration:none;border:1px solid rgba(184,146,74,.4);transition:transform .22s ease,box-shadow .22s ease}
.tme2-pill:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(11,25,44,.22)}
.tme2-intro{background:linear-gradient(180deg,#FDFBF7 0%,#FBF8F1 100%);padding:clamp(48px,6vw,68px) 24px clamp(40px,5vw,56px);text-align:center;border-bottom:1px solid rgba(184,146,74,.22);position:relative}
.tme2-hero-inner{max-width:740px;margin:0 auto}

.tme2-sec2{background:#FBF8F1;padding:clamp(44px,6vw,72px) 24px}
.tme2-sec2-header{max-width:780px;margin:0 auto 38px;text-align:center}
.tme2-sec2-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B8924A;margin:0 0 10px;display:inline-flex;align-items:center;gap:10px}
.tme2-sec2-eyebrow::before,.tme2-sec2-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}
.tme2-h2{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.85rem,3vw,2.35rem);line-height:1.15;color:#0B192C;margin:0;font-weight:700}
.tme2-h2 strong{font-weight:700}
.tme2-h2 .soft{font-weight:400}
.tme2-diamond{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0 18px}
.tme2-diamond::before,.tme2-diamond::after{content:"";height:1px;width:60px;background:#B8924A}
.tme2-diamond .d{color:#B8924A;font-size:8px}
.tme2-sec2-intro{font-size:15px;line-height:1.6;color:#334155;max-width:680px;margin:0 auto}

.tme2-pillars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;max-width:1140px;margin:0 auto;align-items:stretch}
.tme2-pillar-card{background:#ffffff;border:1px solid rgba(184,146,74,.28);border-top:4px solid #c99a5c;border-radius:14px;padding:32px 26px 34px;box-shadow:0 16px 36px rgba(11,25,44,.06),0 2px 8px rgba(184,146,74,.08);display:flex;flex-direction:column;height:100%;box-sizing:border-box;transition:transform .22s ease,box-shadow .22s ease}
.tme2-pillar-card:hover{transform:translateY(-3px);box-shadow:0 22px 46px rgba(11,25,44,.1),0 4px 12px rgba(184,146,74,.12)}
.tme2-pillar-title{font-family:"Noto Serif Display",Georgia,serif;font-size:22px;line-height:1.25;color:#0B192C;margin:0 0 20px;font-weight:700;padding-bottom:14px;border-bottom:1px solid rgba(184,146,74,.18)}
.tme2-pillar-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:13px}
.tme2-pillar-list li{display:flex;align-items:flex-start;gap:11px;font-size:14.5px;line-height:1.45;color:#1E293B;font-weight:500;margin:0}
.tme2-pillar-list .d{color:#B8924A;font-size:9px;line-height:1.45;margin-top:3px;flex-shrink:0}

.tme2-divider{display:flex;align-items:center;justify-content:center;gap:14px;max-width:680px;margin:48px auto 0;padding:0 20px}
.tme2-divider .line{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(184,146,74,.4),transparent)}
.tme2-divider .flourish{color:#B8924A;font-size:10px}

.tme2-sched{background:#FBF8F1;padding:clamp(48px,6vw,76px) 24px clamp(56px,7vw,84px);border-top:1px solid rgba(184,146,74,.22);position:relative;overflow:hidden;text-align:center}
.tme2-sched-inner{position:relative;z-index:1;max-width:1060px;margin:0 auto}
.tme2-sched-eyebrow{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#B8924A;margin:0 0 12px;display:inline-flex;align-items:center;gap:10px}
.tme2-sched-eyebrow::before,.tme2-sched-eyebrow::after{content:"";display:inline-block;width:28px;height:1px;background:#B8924A;flex-shrink:0}
.tme2-sched-h{font-family:"Noto Serif Display",Georgia,serif;font-size:clamp(1.9rem,3vw,2.6rem);line-height:1.15;color:#0B192C;margin:0 0 12px;font-weight:700}
.tme2-sched-sub{font-size:15px;line-height:1.6;color:#475569;max-width:660px;margin:0 auto 24px}

.tme2-trust{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px 28px;background:#FDFBF7;border:1px solid rgba(184,146,74,.42);border-radius:10px;box-shadow:0 4px 14px rgba(11,25,44,.04);padding:14px 28px;margin:0 auto 38px;max-width:1020px;box-sizing:border-box}
.tme2-trust-item{display:inline-flex;align-items:center;gap:9px;font-size:13.5px;font-weight:600;color:#0B192C;white-space:nowrap}
.tme2-trust-item .d{color:#B8924A;font-size:8px;line-height:1}

.tme2-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:0 auto 38px;max-width:1020px;text-align:center}
.tme2-step{background:#ffffff;border:1px solid rgba(184,146,74,.28);border-radius:14px;padding:26px 22px 24px;box-shadow:0 6px 20px rgba(11,25,44,.04);display:flex;flex-direction:column;align-items:center}
.tme2-step-num{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:999px;background:#0B192C;color:#FBF9F5;border:1.5px solid #B8924A;font-weight:700;font-size:14px;margin:0 auto 12px;box-shadow:0 4px 12px rgba(11,25,44,.16);flex-shrink:0}
.tme2-step h3{font-family:"Noto Serif Display",Georgia,serif;font-size:18px;line-height:1.25;color:#0B192C;margin:0 0 8px;font-weight:700}
.tme2-step p{font-size:13.5px;line-height:1.55;color:#475569;margin:0}

.tme2-cal-panel{background:#ffffff;border:1px solid rgba(184,146,74,.35);border-top:3px solid #c99a5c;border-radius:18px;box-shadow:0 22px 54px rgba(11,25,44,.09),0 4px 14px rgba(184,146,74,.06);padding:16px;max-width:1000px;margin:0 auto;box-sizing:border-box}
.tme2-cal-panel iframe{display:block;width:100%;border:none;border-radius:12px;min-height:700px;background:#fff}
.tme2-sched-note{font-size:13px;color:#475569;margin:18px 0 0}
.tme2-sched-note a{color:#B8924A;font-weight:700;text-decoration:underline}

@media(max-width:920px){
  .tme2-pillars{grid-template-columns:1fr;gap:20px;max-width:580px}
}
@media(max-width:860px){
  .tme2-steps{grid-template-columns:1fr;gap:14px;text-align:left}
  .tme2-step{flex-direction:row;align-items:flex-start;gap:16px;padding:18px}
  .tme2-step-num{margin:0}
}
@media(max-width:680px){
  .tme2-cal-panel iframe{min-height:640px}
  .tme2-cal-panel{padding:10px;border-radius:14px}
  .tme2-trust{padding:12px 16px;gap:10px 18px}
  .tme2-trust-item{font-size:12.5px;white-space:normal}
}
html{scroll-behavior:smooth}
#schedule{scroll-margin-top:96px}
.tme2-foot{background:#001B3D;color:#fff;padding:28px 20px 24px;font-size:13px;text-align:left}
.tme2-foot a{color:#fff;text-decoration:none}
.tme2-foot .tme2-foot-social{display:flex;gap:24px;margin:0 0 14px}
.tme2-foot .tme2-foot-social a{display:inline-flex;align-items:center;gap:6px}
.tme2-foot .tme2-foot-social img{width:22px;height:22px}
.tme2-foot .tme2-foot-legal{border-top:1px solid rgba(255,255,255,.15);padding-top:14px;font-size:12px;color:rgba(255,255,255,.8);display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}
.tme2-foot .tme2-compliance{margin-top:10px;font-size:12px;color:rgba(255,255,255,.6)}
@media(max-width:560px){.tme2-foot-legal{flex-direction:column;gap:8px}}
</style>
<div class="tme2-page">
<main>
<section class="tme2-intro">
  <div class="tme2-hero-inner">
    <div class="tme2-eyebrow">DRA TAX MENTORSHIP</div>
    <h1 class="tme2-h1">Ready to Prepare Taxes for Clients?</h1>
    <p class="tme2-body">Get the software, training, business setup, and support you need to prepare your first client returns.</p>
    <a class="tme2-pill" href="#schedule">Book Your Tier 1 Call</a>
  </div>
</section>

<section class="tme2-sec2">
  <div class="tme2-sec2-header">
    <div class="tme2-sec2-eyebrow">FOR NEW TAX PREPARERS</div>
    <h2 class="tme2-h2"><strong>TIER 1 :</strong> <span class="soft">SOFTWARE PACKAGE</span></h2>
    <div class="tme2-diamond"><span class="d">◆</span></div>
    <p class="tme2-sec2-intro">Complete business launch framework, professional software, and dedicated compliance support.</p>
  </div>

  <div class="tme2-pillars">
    <div class="tme2-pillar-card">
      <h3 class="tme2-pillar-title">Software &amp; Compliance</h3>
      <ul class="tme2-pillar-list">
        <li><span class="d">◆</span><span>Professional Tax Software</span></li>
        <li><span class="d">◆</span><span>Software Training</span></li>
        <li><span class="d">◆</span><span>IRS Registration</span></li>
        <li><span class="d">◆</span><span>Bank Registration</span></li>
        <li><span class="d">◆</span><span>Tax Law Updates</span></li>
        <li><span class="d">◆</span><span>Tax Returns Review Before IRS Submission</span></li>
        <li><span class="d">◆</span><span>Client Forms</span></li>
      </ul>
    </div>

    <div class="tme2-pillar-card">
      <h3 class="tme2-pillar-title">Business Launch Setup</h3>
      <ul class="tme2-pillar-list">
        <li><span class="d">◆</span><span>Custom Business Name</span></li>
        <li><span class="d">◆</span><span>The Blueprint to the Tax Advisor &amp; Associates</span></li>
        <li><span class="d">◆</span><span>Offer Tax Loans</span></li>
        <li><span class="d">◆</span><span>Business Payroll Setup</span></li>
        <li><span class="d">◆</span><span>Tech Support</span></li>
      </ul>
    </div>

    <div class="tme2-pillar-card">
      <h3 class="tme2-pillar-title">Coaching &amp; Growth</h3>
      <ul class="tme2-pillar-list">
        <li><span class="d">◆</span><span>Experienced Business Coach</span></li>
        <li><span class="d">◆</span><span>Tax Education Training</span></li>
        <li><span class="d">◆</span><span>Business Training</span></li>
        <li><span class="d">◆</span><span>Marketing and Social Media Training</span></li>
        <li><span class="d">◆</span><span>Team Building Training</span></li>
      </ul>
    </div>
  </div>

  <div class="tme2-divider" aria-hidden="true"><span class="line"></span><span class="flourish">◆</span><span class="line"></span></div>
</section>

<section class="tme2-sched" id="schedule">
  <div class="tme2-sched-inner">
    <div class="tme2-sched-eyebrow">BOOK YOUR CALL</div>
    <h2 class="tme2-sched-h">Book Your Tier 1 Mentorship Call</h2>
    <p class="tme2-sched-sub">A one-on-one call for new tax preparers who want to launch with the right software, training, and support behind them.</p>

    <div class="tme2-trust">
      <span class="tme2-trust-item"><span class="d">◆</span>One-on-one mentorship</span>
      <span class="tme2-trust-item"><span class="d">◆</span>Professional tax software and training</span>
      <span class="tme2-trust-item"><span class="d">◆</span>Returns reviewed before IRS submission</span>
      <span class="tme2-trust-item"><span class="d">◆</span>Experienced business coach</span>
    </div>

    <div class="tme2-steps">
      <div class="tme2-step">
        <span class="tme2-step-num">1</span>
        <h3>Pick your time</h3>
        <p>Choose a day and time that works in the calendar below.</p>
      </div>
      <div class="tme2-step">
        <span class="tme2-step-num">2</span>
        <h3>Meet 1:1 to map your launch</h3>
        <p>We talk through your goals and Tier 1 path.</p>
      </div>
      <div class="tme2-step">
        <span class="tme2-step-num">3</span>
        <h3>Get software, training &amp; support</h3>
        <p>Deploy your tools and prepare your first return.</p>
      </div>
    </div>

    <div class="tme2-cal-panel">
      <iframe src="https://api.leadconnectorhq.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" style="width: 100%;border:none;overflow: hidden;" scrolling="no" id="Eo6P4A5bLSnnPldXZ38e"></iframe>
      <script src="https://link.msgsndr.com/js/form_embed.js" type="text/javascript"></script>
    </div>

    <p class="tme2-sched-note">Questions before you book? Visit the <a href="/tax-mentorship">Tax Mentorship page</a>.</p>
  </div>
</section>
</main>
<footer class="tme2-foot"><div style="max-width:1200px;margin:0 auto"><p style="margin:0 0 16px"><a href="mailto:admin@downrightausomewealth.com">admin@downrightausomewealth.com</a></p><div class="tme2-foot-social"><a href="https://www.facebook.com/DownRightAwesomeWealth/" aria-label="Facebook"><img src="/assets/icon-facebook.svg" alt="Facebook"><span>Facebook</span></a><a href="https://www.instagram.com/DeneshiaRenee" aria-label="Instagram"><img src="/assets/icon-instagram.svg" alt="Instagram"><span>Instagram</span></a><a href="https://www.tiktok.com/@deneshiarenee" aria-label="TikTok"><img src="/assets/icon-tiktok.svg" alt="TikTok"><span>TikTok</span></a></div><div class="tme2-foot-legal"><span>&copy; 2026 Down Right Ausome Wealth. All rights reserved.</span><span><a href="/privacy-policy">Privacy Policy</a> &bull; <a href="/terms-of-service">Terms of Service</a> &bull; <a href="/disclaimer">Disclaimer</a></span></div><p class="tme2-compliance">No outcome, tax refund amount, or business revenue is guaranteed. Results depend on individual effort and market conditions.</p></div></footer></div>`;

// Safely escape single quotes and backslashes for TS single-quoted string
const safeHtml = html
  .replace(/\\/g, "\\\\")
  .replace(/'/g, "\\'")
  .replace(/\r?\n/g, "");

const newEntry = `"tax-mentorship-enroll": {
    title: "Enroll in the Tax Mentorship | Down Right Ausome Wealth",
    css: "/styles.css",
    html: \x27${safeHtml}\x27,
  },`;

content = content.slice(0, startIdx) + newEntry + content.slice(nextIdx);

fs.writeFileSync(file, content, "utf8");
console.log("Successfully updated tax-mentorship-enroll in dra-pages.ts");
