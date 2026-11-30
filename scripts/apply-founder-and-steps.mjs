import fs from "fs";

const p = "src/content/dra-pages.ts";
let src = fs.readFileSync(p, "utf8");

const crIdx = src.indexOf('"credit-resources":');
if (crIdx === -1) throw new Error("credit-resources not found");

// Image 1 from user attachment (Deneshia Renee founder photo):
const founderImg = "https://vibe.filesafe.space/1795100135767119492/attachments/ee6da688-a4b3-4991-a962-90f5ec804078.png";

// HTML block: <section class="cr-what" ... to <section class="cr-why"
const whatHtmlStart = src.indexOf('<section class="cr-what"', crIdx);
const whyHtmlStart = src.indexOf('<section class="cr-why"', whatHtmlStart);
if (whatHtmlStart === -1 || whyHtmlStart === -1) throw new Error("HTML boundaries not found");

// Exact HTML replacement for WHAT WE DO and DIY STEPS:
const newWhatAndStepsHtml = `<section class="cr-what" aria-labelledby="dra-founder-heading">\\n<div class="cr-what-portrait">\\n<img src="${founderImg}" alt="Deneshia Renee, Founder, DRA Tax & Financial Solutions" loading="lazy" decoding="async">\\n<div class="cr-what-nameplate"><strong>Deneshia Renee</strong><span>Founder, DRA Tax & Financial Solutions</span></div>\\n</div>\\n<div class="cr-what-copy">\\n<div class="cr-what-eyebrow">\\n<span class="cr-what-eyebrow-text">WHAT WE DO</span>\\n<span class="cr-what-eyebrow-line"></span>\\n</div>\\n<h2 id="dra-founder-heading">Credit guidance without judgment.</h2>\\n<p class="cr-what-desc">I\\'ll help you understand your credit and figure out where to start.</p>\\n<div class="cr-what-signature-block">\\n<span class="cr-what-sig" aria-hidden="true">Deneshia Renee</span>\\n<span class="cr-what-sig-line"></span>\\n<span class="cr-what-title" aria-hidden="true">FOUNDER, DRA TAX & FINANCIAL SOLUTIONS</span>\\n</div>\\n</div>\\n</section>\\n\\n<section class="cr-steps-sec">\\n<div class="cr-steps-inner">\\n<div class="cr-sec-head"><span class="rule"></span><h2>How Our DIY Program Works</h2><span class="rule"></span></div>\\n<div class="cr-steps">\\n<div class="cr-step">\\n<div class="cr-step-top">\\n<span class="cr-step-num">1</span>\\n<h3>Learn</h3>\\n</div>\\n<p>Get the tools and knowledge to understand your credit.</p>\\n</div>\\n<span class="cr-step-arrow" aria-hidden="true">&rarr;</span>\\n<div class="cr-step">\\n<div class="cr-step-top">\\n<span class="cr-step-num">2</span>\\n<h3>Plan</h3>\\n</div>\\n<p>Create a personalized credit repair plan that fits your goals.</p>\\n</div>\\n<span class="cr-step-arrow" aria-hidden="true">&rarr;</span>\\n<div class="cr-step">\\n<div class="cr-step-top">\\n<span class="cr-step-num">3</span>\\n<h3>Take Action</h3>\\n</div>\\n<p>Use proven steps to dispute, update, and improve your credit.</p>\\n</div>\\n</div>\\n</div>\\n</section>\\n\\n`;

// CSS replacement from /* WHAT WE DO */ to /* WHY CHOOSE */
const whatCssMarker = "/* WHAT WE DO */";
const whyCssMarker = "/* WHY CHOOSE */";
const whatCssIdx = src.indexOf(whatCssMarker, crIdx);
const whyCssIdx = src.indexOf(whyCssMarker, whatCssIdx);
if (whatCssIdx === -1 || whyCssIdx === -1) throw new Error("CSS boundaries not found");

const newWhatAndStepsCss = `/* WHAT WE DO */\\n#main.credit-services .cr-what{background:#f8f5ee;display:grid;grid-template-columns:46% minmax(0,1fr);align-items:center;padding:clamp(36px,5vw,68px) clamp(24px,5vw,72px);gap:clamp(24px,4vw,56px);max-width:1440px;margin:0 auto}\\n#main.credit-services .cr-what-portrait{position:relative;width:100%;max-width:480px;border-radius:4px;overflow:hidden;box-shadow:0 12px 32px rgba(0,24,61,0.12)}\\n#main.credit-services .cr-what-portrait img{width:100%;height:auto;aspect-ratio:4/3.8;object-fit:cover;object-position:left center;display:block}\\n#main.credit-services .cr-what-nameplate{position:absolute;left:18px;bottom:18px;background:#ffffff;border-radius:10px;padding:12px 20px;box-shadow:0 8px 24px rgba(0,24,61,0.14);border:1px solid rgba(214,183,131,0.35);max-width:calc(100% - 36px)}\\n#main.credit-services .cr-what-nameplate strong{display:block;font-family:Georgia,"Cormorant Garamond",serif;font-size:20px;font-weight:700;line-height:1.2;color:#00183d}\\n#main.credit-services .cr-what-nameplate span{display:block;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:500;color:#2c3e55;margin-top:3px;letter-spacing:0.02em}\\n#main.credit-services .cr-what-copy{display:flex;flex-direction:column;justify-content:center;padding:0;border-left:none}\\n#main.credit-services .cr-what-eyebrow{display:flex;flex-direction:column;align-items:flex-start;margin-bottom:18px}\\n#main.credit-services .cr-what-eyebrow-text{font-family:Montserrat,Arial,sans-serif;font-size:13px;font-weight:800;color:#ba9752;letter-spacing:0.18em;text-transform:uppercase;display:block}\\n#main.credit-services .cr-what-eyebrow-line{display:block;width:44px;height:2px;background:#ba9752;margin-top:6px}\\n#main.credit-services .cr-what-copy h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(32px,3.8vw,52px);line-height:1.08;font-weight:700;color:#00183d;margin:0 0 16px;letter-spacing:-0.02em}\\n#main.credit-services .cr-what-copy .cr-what-desc{font-family:Montserrat,Arial,sans-serif;font-size:clamp(15px,1.35vw,18px);line-height:1.6;color:#1c2d42;margin:0 0 28px;max-width:44ch}\\n#main.credit-services .cr-what-signature-block{display:flex;flex-direction:column;align-items:flex-start}\\n#main.credit-services .cr-what-sig{font-family:"Segoe Script","Brush Script MT",cursive;font-size:clamp(30px,3.2vw,44px);font-style:italic;line-height:1.1;color:#00183d;margin:0 0 8px;display:inline-block}\\n#main.credit-services .cr-what-sig-line{display:block;width:min(260px,100%);height:2px;background:#ba9752;margin-bottom:10px}\\n#main.credit-services .cr-what-title{font-family:Montserrat,Arial,sans-serif;font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#00183d;margin:0}\\n/* DIY STEPS */\\n#main.credit-services .cr-steps-sec{background:#ffffff;padding:clamp(44px,6vw,72px) clamp(24px,5vw,72px)}\\n#main.credit-services .cr-steps-inner{max-width:1200px;margin:0 auto}\\n#main.credit-services .cr-steps{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:clamp(12px,2vw,24px);align-items:center}\\n#main.credit-services .cr-step{background:#ffffff;border:1px solid #e2dacd;border-radius:12px;padding:32px 28px;box-shadow:0 4px 18px rgba(0,24,61,0.04);display:flex;flex-direction:column;align-items:flex-start;min-height:180px;justify-content:flex-start}\\n#main.credit-services .cr-step-top{display:flex;align-items:center;gap:12px;margin-bottom:14px}\\n#main.credit-services .cr-step-num{font-family:"Cormorant Garamond",Georgia,serif;font-size:32px;font-weight:700;color:#ba9752;line-height:1}\\n#main.credit-services .cr-step h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:26px;font-weight:700;color:#00183d;line-height:1.1;margin:0}\\n#main.credit-services .cr-step p{font-family:Montserrat,Arial,sans-serif;font-size:14.5px;line-height:1.55;color:#3b4c60;margin:0}\\n#main.credit-services .cr-steps .cr-step-arrow{display:flex;align-items:center;justify-content:center;color:#ba9752;font-size:28px;font-weight:600;padding:0 4px}\\n`;

// First replace HTML:
let updated = src.slice(0, whatHtmlStart) + newWhatAndStepsHtml + src.slice(whyHtmlStart);

// Recalculate CSS indices in updated string:
const newWhatCssIdx = updated.indexOf(whatCssMarker, crIdx);
const newWhyCssIdx = updated.indexOf(whyCssMarker, newWhatCssIdx);

updated = updated.slice(0, newWhatCssIdx) + newWhatAndStepsCss + updated.slice(newWhyCssIdx);

fs.writeFileSync(p, updated, "utf8");
console.log("Successfully updated WHAT WE DO and DIY STEPS in dra-pages.ts");
