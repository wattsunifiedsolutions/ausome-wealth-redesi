import { readFileSync, writeFileSync } from "node:fs";

const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const key = '"credit-resources": {';
const crStart = s.indexOf(key);
const crEnd = s.indexOf("\n  },", crStart);
let b = s.slice(crStart, crEnd);

const dq = String.raw`\"`;  // escaped double quote for TS string
const nl = String.raw`\n`;  // literal backslash-n

// ---- 1) Replace diy-easy-section CSS + HTML ----
// Find the diy-easy-section CSS block start
const cssAnchor = ".diy-easy-section{";
const cssA = b.indexOf(cssAnchor);
if (cssA >= 0) {
  // Find end: next ".dra-conv-sec{" or "#main.credit-services" 
  let cssEnd = b.length;
  for (const a of [".dra-conv-sec{", "#main.credit-services"]) {
    const ai = b.indexOf(a, cssA + 20);
    if (ai !== -1 && ai < cssEnd) cssEnd = ai;
  }
  const newStepsCss =
    ".cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px auto 26px;padding:0;list-style:none}" + nl +
    ".cr-client-steps li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:6px 14px}" + nl +
    ".cr-client-steps li+li{border-left:1px solid var(--client-gold)}" + nl +
    ".cr-client-steps .step-head{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}" + nl +
    ".cr-client-steps .step-head>span{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700;font-size:13px}" + nl +
    ".cr-client-steps .step-head h3{margin:0;color:var(--client-navy);font-family:" + dq + "Noto Serif Display" + dq + "," + dq + "Cormorant Garamond" + dq + ",Georgia,serif;font-size:19px;line-height:1.1}" + nl +
    ".cr-client-steps li>p{margin:0;color:var(--client-navy);font-size:14px;line-height:1.5;max-width:26ch}" + nl +
    ".credit-services .cr-client-title{display:inline-flex;align-items:center;justify-content:center;gap:18px;color:var(--client-navy);font-family:" + dq + "Noto Serif Display" + dq + "," + dq + "Cormorant Garamond" + dq + ",Georgia,serif;font-size:34px;line-height:1.1;margin:0 auto 4px;text-align:center}" + nl +
    ".credit-services .cr-client-title::before,.credit-services .cr-client-title::after{content:" + dq + dq + ";display:block;width:56px;height:1px;background:var(--client-gold)}" + nl +
    ".cr-client-steps h3,.cr-client-steps p{margin:0}" + nl;
  b = b.slice(0, cssA) + newStepsCss + b.slice(cssEnd);
}

// Find diy-easy-section HTML
const htmlAnchor = '<section class=' + dq + 'diy-easy-section';
const hA = b.indexOf(htmlAnchor);
if (hA >= 0) {
  // Find the closing </section> for this block - look for the next </section> after hA
  let hEnd = b.indexOf("</section>", hA);
  if (hEnd >= 0) {
    hEnd += "</section>".length;
    const newStepsHtml =
      '<section class=' + dq + 'diy-easy-section ivory' + dq + '>' +
      '<div class=' + dq + 'diy-container' + dq + '>' +
      '<h2 class=' + dq + 'cr-client-title' + dq + '>How Our DIY Program Works</h2>' +
      '<ol class=' + dq + 'cr-client-steps' + dq + '>' +
      '<li><div class=' + dq + 'step-head' + dq + '><span aria-hidden=' + dq + 'true' + dq + '>1</span><h3>Learn</h3></div><p>Get easy-to-follow guides, worksheets, and practical tips.</p></li>' +
      '<li><div class=' + dq + 'step-head' + dq + '><span aria-hidden=' + dq + 'true' + dq + '>2</span><h3>Plan</h3></div><p>Create a personalized plan that fits your goals.</p></li>' +
      '<li><div class=' + dq + 'step-head' + dq + '><span aria-hidden=' + dq + 'true' + dq + '>3</span><h3>Take Action</h3></div><p>Put your plan into action with the tools in your kit.</p></li>' +
      '</ol></div></section>';
    b = b.slice(0, hA) + newStepsHtml + b.slice(hEnd);
  }
}

// ---- 2) Replace conv-sec CSS ----
const cssOpen = ".dra-conv-sec{";
const co = b.indexOf(cssOpen);
if (co >= 0) {
  let cEnd = b.length;
  for (const a of ["#main.credit-services", ".dra-client-proof{", "/* Editorial redesign"]) {
    const ai = b.indexOf(a, co + 10);
    if (ai !== -1 && ai < cEnd) cEnd = ai;
  }
  const compactCss =
    ".dra-conv-sec{max-width:1140px;margin:30px auto;padding:0 16px;width:auto;background:transparent}" +
    ".dra-conv-card{position:relative;display:grid;grid-template-columns:1fr 1px 1fr;gap:0;align-items:stretch;background:#F7F2E8;border:2px solid #D8B775;border-radius:22px;box-sizing:border-box;overflow:hidden}" +
    ".dra-conv-col{display:flex;flex-direction:column;justify-content:center;gap:22px;padding:34px clamp(24px,4vw,52px)}" +
    ".dra-conv-choice{display:flex;flex-direction:column;align-items:flex-start;gap:12px}" +
    ".dra-conv-h{margin:0;color:#001B3D;font-family:" + dq + "Noto Serif Display" + dq + "," + dq + "Cormorant Garamond" + dq + ",Georgia,serif;font-size:clamp(20px,1.9vw,26px);line-height:1.14;letter-spacing:-0.01em}" +
    ".dra-conv-sub{margin:0;max-width:46ch;color:#475569;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;line-height:1.6}" +
    ".dra-conv-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;padding:12px 22px;border-radius:8px;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1.2;text-decoration:none;transition:transform .22s ease,background .22s ease,color .22s ease}" +
    ".dra-conv-btn:hover{transform:translateY(-1px)}" +
    ".dra-conv-btn--gold{background:#D6B783;color:#001B3D;border:1px solid #C5A566}" +
    ".dra-conv-btn--gold:hover{background:#E3C897}" +
    ".dra-conv-btn--navy{background:#001B3D;color:#F7F2E8;border:1px solid #D6B783}" +
    ".dra-conv-btn--navy:hover{background:#0A2A52}" +
    ".dra-conv-or{display:flex;align-items:center;justify-content:center;padding:6px 0}" +
    ".dra-conv-or span{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#F7F2E8;border:1px solid #D8B775;color:#A99369;font-family:Raleway,Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.14em}" +
    ".dra-conv-rule{background:#E2D2B0}" +
    "@media(max-width:860px){.dra-conv-card{grid-template-columns:1fr;grid-template-rows:auto 1px auto}.dra-conv-rule{width:100%;height:1px;background:#E2D2B0}.dra-conv-col{padding:30px 22px;gap:20px}}" +
    nl;
  b = b.slice(0, co) + compactCss + b.slice(cEnd);
}

// ---- 3) Replace conv-sec HTML ----
const htmlOpen = '<div class=' + dq + 'dra-conv-sec';
const ho = b.indexOf(htmlOpen);
if (ho >= 0) {
  let hTail = b.indexOf("</div></section>", ho);
  if (hTail >= 0) {
    hTail += "</div></section>".length;
    const compactHtml =
      '<section class=' + dq + 'dra-conv-sec' + dq + ' aria-label=' + dq + 'Choose how to start' + dq + '>' +
      '<div class=' + dq + 'dra-conv-card' + dq + '>' +
      '<div class=' + dq + 'dra-conv-col' + dq + '>' +
      '<div class=' + dq + 'dra-conv-choice' + dq + '>' +
      '<h3 class=' + dq + 'dra-conv-h' + dq + '>Start DIY Kit for $77/Mo</h3>' +
      '<p class=' + dq + 'dra-conv-sub' + dq + '>Accurate filing, strategic planning, and year-round support &mdash; handled by you, guided by us.</p>' +
      '<a class=' + dq + 'dra-conv-btn dra-conv-btn--gold' + dq + ' href=' + dq + '/credit-repair.html' + dq + '>Get Started Now &rsaquo;</a>' +
      '</div>' +
      '<div class=' + dq + 'dra-conv-or' + dq + ' aria-hidden=' + dq + 'true' + dq + '><span>OR</span></div>' +
      '<div class=' + dq + 'dra-conv-choice' + dq + '>' +
      '<h3 class=' + dq + 'dra-conv-h' + dq + '>Prefer We Handle It All For You?</h3>' +
      '<p class=' + dq + 'dra-conv-sub' + dq + '>Restoration, credit building, and personalized guidance &mdash; handled end-to-end by DRA specialists.</p>' +
      '<a class=' + dq + 'dra-conv-btn dra-conv-btn--navy' + dq + ' href=' + dq + '/full-service-credit-repair.html' + dq + '>I Will Pay More To Have It Done For Me &rsaquo;</a>' +
      '</div></div>' +
      '<div class=' + dq + 'dra-conv-rule' + dq + ' aria-hidden=' + dq + 'true' + dq + '></div>' +
      '<div class=' + dq + 'dra-conv-col' + dq + '>' +
      '<div class=' + dq + 'dra-conv-choice' + dq + '>' +
      '<h3 class=' + dq + 'dra-conv-h' + dq + '>Full-Service Credit Restoration</h3>' +
      '<p class=' + dq + 'dra-conv-sub' + dq + '>A dedicated specialist manages your case from start to finish &mdash; bureau disputes, creditor challenges, and monthly coaching.</p>' +
      '<a class=' + dq + 'dra-conv-btn dra-conv-btn--navy' + dq + ' href=' + dq + '/full-service-credit-repair.html' + dq + '>Explore Full-Service Restoration &rsaquo;</a>' +
      '</div></div></div></section>';
    b = b.slice(0, ho) + compactHtml + b.slice(hTail);
  }
}

// ---- 4) Mobile responsive for steps ----
const respAnchor = ".cr-client-steps li+li{border-left:0;border-top:1px solid var(--client-gold)}";
const rIdx = b.indexOf(respAnchor);
if (rIdx >= 0) {
  const add = " .credit-services .cr-client-title{font-size:27px} .credit-services .cr-client-title::before,.credit-services .cr-client-title::after{width:32px} .cr-client-steps li{padding:14px 8px}";
  b = b.slice(0, rIdx + respAnchor.length) + add + b.slice(rIdx + respAnchor.length);
}

const out = s.slice(0, crStart) + b + s.slice(crEnd);
writeFileSync(path, out, "utf8");

const after = readFileSync(path, "utf8");
const ab = after.slice(after.indexOf(key));
console.log("has step-head:", ab.includes("step-head"));
console.log("has cr-client-title::before:", ab.includes("cr-client-title::before"));
console.log("has dra-conv-sec:", ab.includes("dra-conv-sec"));
console.log("has dra-conv-card:", ab.includes("dra-conv-card{"));
console.log("has gauge-col:", ab.includes("dra-conv-gauge-col"));
console.log("has data-fico-gauge:", ab.includes("data-fico-gauge"));
console.log("has 510px:", ab.includes("510px"));
console.log("has $77/Mo:", ab.includes("$77/Mo"));
console.log("has /credit-repair.html:", ab.includes("/credit-repair.html"));
console.log("has full-service dest:", ab.includes("full-service-credit-repair.html"));
console.log("Learn copy:", ab.includes("Get easy-to-follow guides, worksheets, and practical tips"));
console.log("done");