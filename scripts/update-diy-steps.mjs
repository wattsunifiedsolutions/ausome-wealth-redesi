import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const key = '"credit-resources": {';
const crStart = s.indexOf(key);
const crEnd = s.indexOf("\n  },", crStart);
const block = s.slice(crStart, crEnd);

// 1) Replace title + steps HTML (escaped quotes)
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

const htmlIdx = block.indexOf(oldHtml);
if (htmlIdx < 0) { console.error("steps HTML not found"); process.exit(1); }
let b = block.slice(0, htmlIdx) + newHtml + block.slice(htmlIdx + oldHtml.length);

// 2) Replace steps CSS (escaped \\n newlines)
const oldCss = '.cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px 0 26px;padding:0;list-style:none}\\n.cr-client-steps li{display:flex;align-items:flex-start;gap:11px;padding:8px 10px}\\n.cr-client-steps li+li{border-left:1px solid var(--client-gold)}\\n.cr-client-steps li>span{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700}\\n.cr-client-steps h3,.cr-client-steps p{margin:0}\\n';

const cssStart = b.indexOf(oldCss);
if (cssStart < 0) { console.error("steps CSS not found"); process.exit(1); }

const newCss =
  '.cr-client-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px auto 26px;padding:0;list-style:none}\\n' +
  '.cr-client-steps li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:6px 14px}\\n' +
  '.cr-client-steps li+li{border-left:1px solid var(--client-gold)}\\n' +
  '.cr-client-steps .step-head{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}\\n' +
  '.cr-client-steps .step-head>span{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;background:var(--client-gold);color:var(--client-navy);font-weight:700;font-size:13px}\\n' +
  '.cr-client-steps .step-head h3{margin:0;color:var(--client-navy);font-family:"Noto Serif Display","Cormorant Garamond",Georgia,serif;font-size:19px;line-height:1.1}\\n' +
  '.cr-client-steps li>p{margin:0;color:var(--client-navy);font-size:14px;line-height:1.5;max-width:26ch}\\n' +
  '.credit-services .cr-client-title{display:inline-flex;align-items:center;justify-content:center;gap:18px;color:var(--client-navy);font-family:"Noto Serif Display","Cormorant Garamond",Georgia,serif;font-size:34px;line-height:1.1;margin:0 auto 4px;text-align:center}\\n' +
  '.credit-services .cr-client-title::before,.credit-services .cr-client-title::after{content:"";display:block;width:56px;height:1px;background:var(--client-gold)}\\n' +
  '.cr-client-steps h3,.cr-client-steps p{margin:0}\\n';

b = b.slice(0, cssStart) + newCss + b.slice(cssStart + oldCss.length);

// 3) Mobile responsive: stack with horizontal rules + smaller title rules
const respAnchor = '.cr-client-steps li+li{border-left:0;border-top:1px solid var(--client-gold)}';
const respIdx = b.indexOf(respAnchor);
if (respIdx >= 0) {
  const respAdd = ' .credit-services .cr-client-title{font-size:27px} .credit-services .cr-client-title::before,.credit-services .cr-client-title::after{width:32px} .cr-client-steps li{padding:14px 8px}';
  b = b.slice(0, respIdx + respAnchor.length) + respAdd + b.slice(respIdx + respAnchor.length);
}

const out = s.slice(0, crStart) + b + s.slice(crEnd);
writeFileSync(path, out);

const after = readFileSync(path, "utf8");
const ab = after.slice(after.indexOf(key));
console.log("step-head markup:", ab.includes('step-head'));
console.log("title rules CSS:", ab.includes('.cr-client-title::before'));
console.log("Learn copy:", ab.includes("Get easy-to-follow guides, worksheets, and practical tips"));
console.log("Plan copy:", ab.includes("Create a personalized plan that fits your goals"));
console.log("Take Action copy:", ab.includes("Put your plan into action with the tools in your kit"));
console.log("responsive stack:", ab.includes("border-top:1px solid var(--client-gold)"));
console.log("done");
