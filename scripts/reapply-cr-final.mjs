import { readFileSync, writeFileSync } from "node:fs";

const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const q2 = '\\"' + '\\"' + ':';  // -> content:\"\":  (CSS content:"")
const key = '"credit-resources": {';
const crStart = s.indexOf(key);
if (crStart === -1) { console.error("credit-resources not found"); process.exit(1); }
const crEnd = s.indexOf("\n  },", crStart);
if (crEnd === -1) { console.error("credit-resources block end not found"); process.exit(1); }
let b = s.slice(crStart, crEnd);

// ---------------------------------------------------------------------------
// 1) Replace DIY steps title + list HTML.
//    Escaped for single-quoted TS string: \" for attribute quotes, \n literal.
// ---------------------------------------------------------------------------
const oldHtml =
  '<h2 class=\\"cr-client-title\\">How Our DIY Program Works</h2>' +
  '<ol class=\\"cr-client-steps\\">' +
  '<li><span aria-hidden=\\"true\\">1</span><div><h3>Learn</h3><p>Review your credit reports and learn what to look for.</p></div></li>' +
  '<li><span aria-hidden=\\"true\\">2</span><div><h3>Plan</h3><p>Identify items to review and decide where to start.</p></div></li>' +
  '<li><span aria-hidden=\\"true\\">3</span><div><h3>Take Action</h3><p>Use the kit\u2019s guidance and letter templates to take the next step.</p></div></li>' +
  '</ol>';

const newHtml =
  '<h2 class=\\"cr-client-title\\">How Our DIY Program Works</h2>' +
  '<ol class=\\"cr-client-steps\\">' +
  '<li><div class=\\"step-head\\"><span aria-hidden=\\"true\\">1</span><h3>Learn</h3></div><p>Get easy-to-follow guides, worksheets, and practical tips.</p></li>' +
  '<li><div class=\\"step-head\\"><span aria-hidden=\\"true\\">2</span><h3>Plan</h3></div><p>Create a personalized plan that fits your goals.</p></li>' +
  '<li><div class=\\"step-head\\"><span aria-hidden=\\"true\\">3</span><h3>Take Action</h3></div><p>Put your plan into action with the tools in your kit.</p></li>' +
  '</ol>';

const htmlIdx = b.indexOf(oldHtml);
if (htmlIdx < 0) {
  console.log("DIY steps old HTML not found (may already be updated) - checking for step-head...");
  if (!b.includes("step-head")) {
    console.error("step-head not present either; aborting steps update");
    process.exit(1);
  }
} else {
  b = b.slice(0, htmlIdx) + newHtml + b.slice(htmlIdx + oldHtml.length);
}

// ---------------------------------------------------------------------------
// 2) Replace conv-sec HTML block (boundaries: <div class="dra-conv-sec"> ...
//    </div></section>) with compact 2-column text-only markup.
// ---------------------------------------------------------------------------
const htmlOpen = '<div class=\\"dra-conv-sec\\">';
const io = b.indexOf(htmlOpen);
if (io === -1) {
  console.log("conv-sec html open not found (may already be compact)");
} else {
  const it = b.indexOf("</div></section>", io);
  if (it === -1) { console.error("conv-sec html tail not found"); process.exit(1); }
  const compactHtml =
    '<section class=\\"dra-conv-sec\\" aria-label=\\"Choose how to start\\">' +
    '<div class=\\"dra-conv-card\\">' +
    '<div class=\\"dra-conv-col\\">' +
    '<div class=\\"dra-conv-choice\\">' +
    '<h3 class=\\"dra-conv-h\\">Start DIY Kit for $77/Mo</h3>' +
    '<p class=\\"dra-conv-sub\\">Accurate filing, strategic planning, and year-round support &mdash; handled by you, guided by us.</p>' +
    '<a class=\\"dra-conv-btn dra-conv-btn--gold\\" href=\\"/credit-repair.html\\">Get Started Now &rsaquo;</a>' +
    '</div>' +
    '<div class=\\"dra-conv-or\\" aria-hidden=\\"true\\"><span>OR</span></div>' +
    '<div class=\\"dra-conv-choice\\">' +
    '<h3 class=\\"dra-conv-h\\">Prefer We Handle It All For You?</h3>' +
    '<p class=\\"dra-conv-sub\\">Restoration, credit building, and personalized guidance &mdash; handled end-to-end by DRA specialists.</p>' +
    '<a class=\\"dra-conv-btn dra-conv-btn--navy\\" href=\\"/full-service-credit-repair.html\\">I Will Pay More To Have It Done For Me &rsaquo;</a>' +
    '</div>' +
    '</div>' +
    '<div class=\\"dra-conv-rule\\" aria-hidden=\\"true\\"></div>' +
    '<div class=\\"dra-conv-col\\">' +
    '<div class=\\"dra-conv-choice\\">' +
    '<h3 class=\\"dra-conv-h\\">Full-Service Credit Restoration</h3>' +
    '<p class=\\"dra-conv-sub\\">A dedicated specialist manages your case from start to finish &mdash; bureau disputes, creditor challenges, and monthly coaching.</p>' +
    '<a class=\\"dra-conv-btn dra-conv-btn--navy\\" href=\\"/full-service-credit-repair.html\\">Explore Full-Service Restoration &rsaquo;</a>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</section>';
  b = b.slice(0, io) + compactHtml + b.slice(it + "</div></section>".length);
}

// ---------------------------------------------------------------------------
// 3) Replace conv-sec CSS (from ".dra-conv-sec{" to end of conv/gauge css).
// ---------------------------------------------------------------------------
const cssOpen = ".dra-conv-sec{";
const co = b.indexOf(cssOpen);
if (co === -1) {
  console.log("conv-sec css open not found (may already be compact)");
} else {
  // Find end anchor: the next "#main.credit-services .cr-founder" or
  // "/* Editorial redesign" comment, whichever comes first after co.
  let endIdx = b.length;
  const anchors = [
    "#main.credit-services .cr-founder",
    "/* Editorial redesign",
    ".dra-client-proof{",
  ];
  for (const a of anchors) {
    const ai = b.indexOf(a, co + 10);
    if (ai !== -1 && ai < endIdx) endIdx = ai;
  }
  if (endIdx === b.length) {
    console.error("conv-sec css end anchor not found");
    process.exit(1);
  }
  const compactCss =
    ".dra-conv-sec{max-width:1140px;margin:30px auto;padding:0 16px;width:auto;background:transparent}" +
    ".dra-conv-card{position:relative;display:grid;grid-template-columns:1fr 1px 1fr;gap:0;align-items:stretch;background:#F7F2E8;border:2px solid #D8B775;border-radius:22px;box-sizing:border-box;overflow:hidden}" +
    ".dra-conv-col{display:flex;flex-direction:column;justify-content:center;gap:22px;padding:34px clamp(24px,4vw,52px)}" +
    ".dra-conv-choice{display:flex;flex-direction:column;align-items:flex-start;gap:12px}" +
    ".dra-conv-h{margin:0;color:#001B3D;font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:clamp(20px,1.9vw,26px);line-height:1.14;letter-spacing:-0.01em}" +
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
    "\\n";
  b = b.slice(0, co) + compactCss + b.slice(endIdx);
}

// ---------------------------------------------------------------------------
// 4) Replace DIY steps CSS if the old rule is present.
// ---------------------------------------------------------------------------
const oldStepsCss =
  ".cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px 0 26px;padding:0;list-style:none}\\n" +
  ".cr-client-steps li{display:flex;align-items:flex-start;gap:11px;padding:8px 10px}\\n" +
  ".cr-client-steps li+li{border-left:1px solid var(--client-gold)}\\n" +
  ".cr-client-steps li>span{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700}\\n" +
  ".cr-client-steps h3,.cr-client-steps p{margin:0}\\n";
const scs = b.indexOf(oldStepsCss);
if (scs >= 0) {
  const newStepsCss =
    ".cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px auto 26px;padding:0;list-style:none}\\n" +
    ".cr-client-steps li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:6px 14px}\\n" +
    ".cr-client-steps li+li{border-left:1px solid var(--client-gold)}\\n" +
    ".cr-client-steps .step-head{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}\\n" +
    ".cr-client-steps .step-head>span{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700;font-size:13px}\\n" +
    ".cr-client-steps .step-head h3{margin:0;color:var(--client-navy);font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:19px;line-height:1.1}\\n" +
    ".cr-client-steps li>p{margin:0;color:var(--client-navy);font-size:14px;line-height:1.5;max-width:26ch}\\n" +
    ".credit-services .cr-client-title{display:inline-flex;align-items:center;justify-content:center;gap:18px;color:var(--client-navy);font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:34px;line-height:1.1;margin:0 auto 4px;text-align:center}\\n" +
    ".credit-services .cr-client-title::before,.credit-services .cr-client-title::after{content:" + q2 + ":display:block;width:56px;height:1px;background:var(--client-gold)}\\n" +
    ".cr-client-steps h3,.cr-client-steps p{margin:0}\\n";
  b = b.slice(0, scs) + newStepsCss + b.slice(scs + oldStepsCss.length);
}

// 5) Mobile responsive for steps (append if not present)
const respAnchor = ".cr-client-steps li+li{border-left:0;border-top:1px solid var(--client-gold)}";
const rIdx = b.indexOf(respAnchor);
if (rIdx >= 0) {
  const add = " .credit-services .cr-client-title{font-size:27px} .credit-services .cr-client-title::before,.credit-services .cr-client-title::after{width:32px} .cr-client-steps li{padding:14px 8px}";
  b = b.slice(0, rIdx + respAnchor.length) + add + b.slice(rIdx + respAnchor.length);
}

const out = s.slice(0, crStart) + b + s.slice(crEnd);
writeFileSync(path, out, "utf8");

// verify
const after = readFileSync(path, "utf8");
const ab = after.slice(after.indexOf(key));
console.log("has step-head:", ab.includes("step-head"));
console.log("has cr-client-title rules:", ab.includes(".cr-client-title::before"));
console.log("has dra-conv-sec:", ab.includes("dra-conv-sec"));
console.log("has dra-conv-card:", ab.includes("dra-conv-card"));
console.log("has gauge-col:", ab.includes("dra-conv-gauge-col"));
console.log("has data-fico-gauge:", ab.includes("data-fico-gauge"));
console.log("has 510px:", ab.includes("510px"));
console.log("has \$77/Mo:", ab.includes("$77/Mo"));
console.log("has /credit-repair.html:", ab.includes("/credit-repair.html"));
console.log("has full-service dest:", ab.includes("full-service-credit-repair.html"));
console.log("Learn copy:", ab.includes("Get easy-to-follow guides, worksheets, and practical tips"));
console.log("done");