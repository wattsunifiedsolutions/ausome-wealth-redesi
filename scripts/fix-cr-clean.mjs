import { readFileSync, writeFileSync } from "node:fs";

const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const key = '"credit-resources": {';
const crStart = s.indexOf(key);
const crEnd = s.indexOf("\n  },", crStart);
let b = s.slice(crStart, crEnd);

// ============================================================
// 1) Replace conv-sec CSS: from ".dra-conv-sec{" to the next
//    anchor that starts a non-conv style block.
// ============================================================
{
  const cssOpen = ".dra-conv-sec{";
  const co = b.indexOf(cssOpen);
  if (co === -1) { console.error("conv css start not found"); process.exit(1); }
  let cEnd = b.length;
  for (const a of ["#main.credit-services", ".dra-client-proof{", "/* Editorial redesign"]) {
    const ai = b.indexOf(a, co + 10);
    if (ai !== -1 && ai < cEnd) cEnd = ai;
  }
  const css = String.raw`.dra-conv-sec{max-width:1140px;margin:30px auto;padding:0 16px;width:auto;background:transparent}.dra-conv-card{position:relative;display:grid;grid-template-columns:1fr 1px 1fr;gap:0;align-items:stretch;background:#F7F2E8;border:2px solid #D8B775;border-radius:22px;box-sizing:border-box;overflow:hidden}.dra-conv-col{display:flex;flex-direction:column;justify-content:center;gap:22px;padding:34px clamp(24px,4vw,52px)}.dra-conv-choice{display:flex;flex-direction:column;align-items:flex-start;gap:12px}.dra-conv-h{margin:0;color:#001B3D;font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:clamp(20px,1.9vw,26px);line-height:1.14;letter-spacing:-0.01em}.dra-conv-sub{margin:0;max-width:46ch;color:#475569;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;line-height:1.6}.dra-conv-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;padding:12px 22px;border-radius:8px;font-family:Raleway,Montserrat,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1.2;text-decoration:none;transition:transform .22s ease,background .22s ease,color .22s ease}.dra-conv-btn:hover{transform:translateY(-1px)}.dra-conv-btn--gold{background:#D6B783;color:#001B3D;border:1px solid #C5A566}.dra-conv-btn--gold:hover{background:#E3C897}.dra-conv-btn--navy{background:#001B3D;color:#F7F2E8;border:1px solid #D6B783}.dra-conv-btn--navy:hover{background:#0A2A52}.dra-conv-or{display:flex;align-items:center;justify-content:center;padding:6px 0}.dra-conv-or span{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#F7F2E8;border:1px solid #D8B775;color:#A99369;font-family:Raleway,Arial,sans-serif;font-size:12px;font-weight:800;letter-spacing:.14em}.dra-conv-rule{background:#E2D2B0}@media(max-width:860px){.dra-conv-card{grid-template-columns:1fr;grid-template-rows:auto 1px auto}.dra-conv-rule{width:100%;height:1px;background:#E2D2B0}.dra-conv-col{padding:30px 22px;gap:20px}}` + String.raw`\n`;
  b = b.slice(0, co) + css + b.slice(cEnd);
  console.log("conv css replaced");
}

// ============================================================
// 2) Replace conv-sec HTML: from '<div class="dra-conv-sec">'
//    to '</div></section>'
// ============================================================
{
  const htmlOpen = String.raw`<div class=\"dra-conv-sec\">`;
  const ho = b.indexOf(htmlOpen);
  if (ho === -1) { console.error("conv html open not found"); process.exit(1); }
  const tail = "</div></section>";
  const ht = b.indexOf(tail, ho);
  if (ht === -1) { console.error("conv html tail not found"); process.exit(1); }
  const html = String.raw`<section class=\"dra-conv-sec\" aria-label=\"Choose how to start\"><div class=\"dra-conv-card\"><div class=\"dra-conv-col\"><div class=\"dra-conv-choice\"><h3 class=\"dra-conv-h\">Start DIY Kit for $77/Mo</h3><p class=\"dra-conv-sub\">Accurate filing, strategic planning, and year-round support &mdash; handled by you, guided by us.</p><a class=\"dra-conv-btn dra-conv-btn--gold\" href=\"/credit-repair.html\">Get Started Now &rsaquo;</a></div><div class=\"dra-conv-or\" aria-hidden=\"true\"><span>OR</span></div><div class=\"dra-conv-choice\"><h3 class=\"dra-conv-h\">Prefer We Handle It All For You?</h3><p class=\"dra-conv-sub\">Restoration, credit building, and personalized guidance &mdash; handled end-to-end by DRA specialists.</p><a class=\"dra-conv-btn dra-conv-btn--navy\" href=\"/full-service-credit-repair.html\">I Will Pay More To Have It Done For Me &rsaquo;</a></div></div><div class=\"dra-conv-rule\" aria-hidden=\"true\"></div><div class=\"dra-conv-col\"><div class=\"dra-conv-choice\"><h3 class=\"dra-conv-h\">Full-Service Credit Restoration</h3><p class=\"dra-conv-sub\">A dedicated specialist manages your case from start to finish &mdash; bureau disputes, creditor challenges, and monthly coaching.</p><a class=\"dra-conv-btn dra-conv-btn--navy\" href=\"/full-service-credit-repair.html\">Explore Full-Service Restoration &rsaquo;</a></div></div></div></section>`;
  b = b.slice(0, ho) + html + b.slice(ht + tail.length);
  console.log("conv html replaced");
}

// ============================================================
// 3) Update diy-easy-section CSS if present
// ============================================================
{
  const cssAnchor = ".diy-easy-section{";
  const ca = b.indexOf(cssAnchor);
  if (ca >= 0) {
    let cEnd2 = b.length;
    for (const a of [".dra-conv-sec{", "#main.credit-services"]) {
      const ai = b.indexOf(a, ca + 20);
      if (ai !== -1 && ai < cEnd2) cEnd2 = ai;
    }
    const stepsCss = String.raw`.cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px auto 26px;padding:0;list-style:none}\n.cr-client-steps li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:6px 14px}\n.cr-client-steps li+li{border-left:1px solid var(--client-gold)}\n.cr-client-steps .step-head{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}\n.cr-client-steps .step-head>span{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700;font-size:13px}\n.cr-client-steps .step-head h3{margin:0;color:var(--client-navy);font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:19px;line-height:1.1}\n.cr-client-steps li>p{margin:0;color:var(--client-navy);font-size:14px;line-height:1.5;max-width:26ch}\n.credit-services .cr-client-title{display:inline-flex;align-items:center;justify-content:center;gap:18px;color:var(--client-navy);font-family:'Noto Serif Display','Cormorant Garamond',Georgia,serif;font-size:34px;line-height:1.1;margin:0 auto 4px;text-align:center}\n.credit-services .cr-client-title::before,.credit-services .cr-client-title::after{content:"";display:block;width:56px;height:1px;background:var(--client-gold)}\n.cr-client-steps h3,.cr-client-steps p{margin:0}\n`;
    b = b.slice(0, ca) + stepsCss + b.slice(cEnd2);
    console.log("steps css replaced");
  }
}

// ============================================================
// 4) Update diy-easy-section HTML if present
// ============================================================
{
  const htmlAnchor = String.raw`<section class=\"diy-easy-section`;
  const ha = b.indexOf(htmlAnchor);
  if (ha >= 0) {
    const hEnd2 = b.indexOf("</section>", ha);
    if (hEnd2 >= 0) {
      const end2 = hEnd2 + "</section>".length;
      const stepsHtml = String.raw`<section class=\"diy-easy-section ivory\"><div class=\"diy-container\"><h2 class=\"cr-client-title\">How Our DIY Program Works</h2><ol class=\"cr-client-steps\"><li><div class=\"step-head\"><span aria-hidden=\"true\">1</span><h3>Learn</h3></div><p>Get easy-to-follow guides, worksheets, and practical tips.</p></li><li><div class=\"step-head\"><span aria-hidden=\"true\">2</span><h3>Plan</h3></div><p>Create a personalized plan that fits your goals.</p></li><li><div class=\"step-head\"><span aria-hidden=\"true\">3</span><h3>Take Action</h3></div><p>Put your plan into action with the tools in your kit.</p></li></ol></div></section>`;
      b = b.slice(0, ha) + stepsHtml + b.slice(end2);
      console.log("steps html replaced");
    }
  }
}

// ============================================================
// 5) Mobile responsive for steps
// ============================================================
{
  const respAnchor = ".cr-client-steps li+li{border-left:0;border-top:1px solid var(--client-gold)}";
  const ri = b.indexOf(respAnchor);
  if (ri >= 0) {
    const add = String.raw` .credit-services .cr-client-title{font-size:27px} .credit-services .cr-client-title::before,.credit-services .cr-client-title::after{width:32px} .cr-client-steps li{padding:14px 8px}`;
    b = b.slice(0, ri + respAnchor.length) + add + b.slice(ri + respAnchor.length);
    console.log("steps responsive added");
  }
}

const out = s.slice(0, crStart) + b + s.slice(crEnd);
writeFileSync(path, out, "utf8");

// verify
const after = readFileSync(path, "utf8");
const ab = after.slice(after.indexOf(key));
console.log("---verify---");
console.log("step-head:", ab.includes("step-head"));
console.log("cr-client-title::before:", ab.includes("cr-client-title::before"));
console.log("dra-conv-sec:", ab.includes("dra-conv-sec"));
console.log("dra-conv-card{:", ab.includes("dra-conv-card{"));
console.log("gauge-col:", ab.includes("dra-conv-gauge-col"));
console.log("510px:", ab.includes("510px"));
console.log("$77/Mo:", ab.includes("$77/Mo"));
console.log("/credit-repair.html:", ab.includes("/credit-repair.html"));
console.log("full-service:", ab.includes("full-service-credit-repair.html"));
console.log("Learn copy:", ab.includes("Get easy-to-follow guides, worksheets, and practical tips"));
console.log("done");