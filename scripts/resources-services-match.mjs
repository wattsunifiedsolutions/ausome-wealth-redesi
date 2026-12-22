import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let src = fs.readFileSync(file, "utf8");
const before = src;

/* Insert a new <style> block right before the big resources style block that
   starts with the Google-font @import. It lands after the existing "premium
   polish" block, so equal-specificity rules here win by source order. */
const anchor =
  '<style>@import url("https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,500;0,600;1,500;1,600&family=Raleway:wght@500;600;700&display=swap");';
if (!src.includes(anchor)) throw new Error("anchor not found");

const css = [
  "/* ===== Resources: exact /services premium reference =====",
  "   Tokens copied from the approved /services page:",
  "   page bg #f7ecde + Arial body, Georgia serif headings (h1 700, h2/h3 600, -.035em),",
  "   .dso-eyebrow (16px/700, .22em, 32px gold dash), .dso-hero (#081b2e, 420x200 gold arc,",
  "   h1 clamp(38px,4.15vw,66px), em #e3b876 block, .dso-rule 66x2 #dabb80, p clamp(17px,1.5vw,22px)),",
  "   .dso-proof h2 (centered, flanking 1px #b99a68 rules, clamp(32px,3.6vw,54px)),",
  "   .dso-card-light (ivory gradient, 1px #d3b989, radius 20, 0 12px 28px #1a23351a, 25px/26px padding),",
  "   .dso-close (#08182b band, 1px #c3a36f rules). ===== */",

  "main#main.dra-resource-directory .rd2{font-family:Arial,Helvetica,sans-serif;background:#f7ecde}",
  'main#main.dra-resource-directory .rd2 h1,main#main.dra-resource-directory .rd2 h2,main#main.dra-resource-directory .rd2 h3{font-family:Georgia,"Times New Roman",serif;letter-spacing:-.035em;line-height:1.05;text-transform:none}',
  "main#main.dra-resource-directory .rd2 p{font-family:Arial,Helvetica,sans-serif}",
  "main#main.dra-resource-directory .rd2 .rd2-inner{max-width:1180px}",

  /* eyebrow — .dso-eyebrow */
  "main#main.dra-resource-directory .rd2 .rd2-eyebrow,main#main.dra-resource-directory .rd2 .rd2-path-lead{display:flex;align-items:center;gap:16px;font:700 16px/1.4 Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#fff;margin:0 0 13px}",
  'main#main.dra-resource-directory .rd2 .rd2-eyebrow:before,main#main.dra-resource-directory .rd2 .rd2-path-lead:before{content:"";flex:0 0 auto;height:1px;width:32px;background:#bb934e}',

  /* hero — .dso-hero */
  "main#main.dra-resource-directory .rd2 .rd2-hero{background:#081b2e;min-height:455px;color:#fff}",
  'main#main.dra-resource-directory .rd2 .rd2-hero:after{content:"";position:absolute;width:420px;height:200px;border:1px solid #d4aa64;border-radius:50%;transform:rotate(-22deg);left:-180px;top:-75px;box-shadow:0 -8px 24px #d4aa6438;pointer-events:none;z-index:-1}',
  "main#main.dra-resource-directory .rd2 .rd2-book-scene{background:transparent}",
  "main#main.dra-resource-directory .rd2 .rd2-hero h1{font-size:clamp(38px,4.15vw,66px);font-weight:700;line-height:1.05;letter-spacing:-.035em;color:#f8f1de;margin:0 0 16px}",
  "main#main.dra-resource-directory .rd2 .rd2-hero h1 em{display:block;color:#e3b876;font-weight:600;font-style:italic}",
  'main#main.dra-resource-directory .rd2 .rd2-hero h1:after{content:"";display:block;width:66px;height:2px;background:#dabb80;margin-top:15px}',
  "main#main.dra-resource-directory .rd2 .rd2-hero p:not(.rd2-eyebrow){font-size:clamp(17px,1.5vw,22px);max-width:420px;margin:17px 0 20px;line-height:1.35;color:#fff}",

  /* products — .dso-proof heading + .dso-card-light cards */
  "main#main.dra-resource-directory .rd2 .rd2-products{background:#f7ecde;color:#112033;padding:clamp(30px,3.4vw,48px) 0 clamp(34px,3.8vw,52px)}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head{margin:0 auto clamp(22px,2.4vw,32px);max-width:1000px}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2{display:flex;justify-content:center;align-items:center;gap:24px;font-size:clamp(32px,3.6vw,54px);font-weight:600;color:#102035;margin:0 0 22px}",
  'main#main.dra-resource-directory .rd2 .rd2-section-head h2:before,main#main.dra-resource-directory .rd2 .rd2-section-head h2:after{content:"";height:1px;background:#b99a68;flex:1;max-width:180px}',
  "main#main.dra-resource-directory .rd2 .rd2-section-head p{font-size:13px;color:#484033;line-height:1.5;margin:0 auto}",
  "main#main.dra-resource-directory .rd2 .rd2-product{background:linear-gradient(135deg,#fff8ed,#f0dfc8);border:1px solid #d3b989;border-radius:20px;box-shadow:0 12px 28px #1a23351a}",
  "main#main.dra-resource-directory .rd2 .rd2-cover-art{background:transparent;padding:clamp(16px,2vw,26px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:25px clamp(20px,2.4vw,34px) 26px}",
  "main#main.dra-resource-directory .rd2 .rd2-product h3{font-size:clamp(24px,2.4vw,34px);font-weight:600;line-height:1.06;letter-spacing:-.035em;color:#122039;margin:0 0 10px}",
  "main#main.dra-resource-directory .rd2 .rd2-product p{font-size:15px;line-height:1.5;color:#3d3423;margin:0 0 16px}",

  /* band — .dso-close, vertical padding 20% tighter (66/68 -> 53/54 desktop, 38/40 -> 30/32 phone) */
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{background:#08182b!important;color:#fff!important;border-top:1px solid #c3a36f!important;border-bottom:3px solid #c3a36f!important;padding:clamp(34px,3.84vw,53px) 0 clamp(35px,4vw,54px)!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead{justify-content:center;color:#fff!important;margin:0 0 13px!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths h2{font-size:clamp(27px,3.3vw,39px)!important;font-weight:600!important;line-height:1.12!important;letter-spacing:-.035em!important;color:#fff!important;margin:0 auto 16px!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-line{color:#fff!important;line-height:1.35!important;max-width:520px!important;margin:0 auto 24px!important}",

  /* phone */
  "@media(max-width:830px){",
  "main#main.dra-resource-directory .rd2 .rd2-hero{min-height:0}",
  "main#main.dra-resource-directory .rd2 .rd2-hero h1{font-size:clamp(32px,5.6vw,48px)}",
  "main#main.dra-resource-directory .rd2 .rd2-hero h1:after{margin:15px auto 0}",
  "main#main.dra-resource-directory .rd2 .rd2-hero-copy .rd2-eyebrow{justify-content:center}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2{font-size:clamp(28px,6.4vw,38px)}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2:before,main#main.dra-resource-directory .rd2 .rd2-section-head h2:after{display:none}",
  "main#main.dra-resource-directory .rd2 .rd2-product{border-radius:16px}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:20px 18px 22px}",
  "main#main.dra-resource-directory .rd2 .rd2-product h3{font-size:clamp(20px,5.2vw,26px)}",
  "}",
  "@media(max-width:760px){",
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{padding:30px 0 32px!important}",
  "}",
].join("");

src = src.replace(anchor, "<style>" + css + "</style>" + anchor);

if (src === before) throw new Error("no changes applied");
fs.writeFileSync(file, src);
console.log("ok: services-match block inserted,", css.length, "chars");
