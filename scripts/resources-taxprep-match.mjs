import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const marker = "/* ===== Resources: exact /services premium reference =====";
const i = s.indexOf(marker);
if (i < 0) throw new Error("services-match block not found");
const st = s.lastIndexOf("<style>", i);
const en = s.indexOf("</style>", i) + "</style>".length;
if (st < 0 || en <= st) throw new Error("style bounds not found");

const css = [
  "/* ===== Resources: exact /tax-preparation premium reference =====",
  "   Tokens copied from the approved /tax-preparation page:",
  "   body Montserrat 16px/1.65 #00183d; headings \"Cormorant Garamond\" 700, -.045em;",
  "   hero #071325 paneled navy, eyebrow 12px/700 ls 2.5px uppercase #d6c08f + 3px gold rule under,",
  "   h1 54px/700 ls -2.43px #f8f1de, sub Montserrat 18px/1.65 #f4f0e9,",
  "   gold button \"Cormorant Garamond\" 19px/800, gradient #f0d49a->#c99a5c, 1px #f6e3b5, radius 6, 12px 24px;",
  "   ivory section radial-gradient(#fffdf8,#fbf3e7), gold overline rules #cba560 (98x2),",
  "   h2 62px/700 ls -2.16px #081833, card gradient(135deg,#fffdf9,#fcf0dd 48%,#fffbf5) 1px #ebd7b7",
  "   radius 18 + layered gold shadow, h3 35px/700 #081833, body Montserrat 500 #081833;",
  "   navy band #0b192e, serif title #f4f0e9. ===== */",

  "main#main.dra-resource-directory .rd2{font-family:Montserrat,Arial,Helvetica,sans-serif;background:#f7ecde;color:#00183d}",
  'main#main.dra-resource-directory .rd2 h1,main#main.dra-resource-directory .rd2 h2,main#main.dra-resource-directory .rd2 h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:700;letter-spacing:-.045em;line-height:1.05;text-transform:none;text-wrap:balance}',
  "main#main.dra-resource-directory .rd2 p{font-family:Montserrat,Arial,Helvetica,sans-serif}",
  "main#main.dra-resource-directory .rd2 .rd2-inner{max-width:1180px}",

  /* hero */
  "main#main.dra-resource-directory .rd2 .rd2-hero{background:#071325;min-height:519px;color:#f8f1de}",
  'main#main.dra-resource-directory .rd2 .rd2-hero:after{content:none}',
  "main#main.dra-resource-directory .rd2 .rd2-hero .rd2-inner{padding:48px 0}",
  "main#main.dra-resource-directory .rd2 .rd2-hero-copy{max-width:560px;width:52%}",
  "main#main.dra-resource-directory .rd2 .rd2-book-scene{background:#071325}",
  "main#main.dra-resource-directory .rd2 .rd2-eyebrow{display:inline-block;font:700 12px/1.4 Montserrat,Arial,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#d6c08f;border-bottom:3px solid #d6c08f;padding:0 0 6px;margin:0 0 12px}",
  'main#main.dra-resource-directory .rd2 .rd2-eyebrow:before{content:none}',
  "main#main.dra-resource-directory .rd2 .rd2-hero h1{font-size:54px;font-weight:700;letter-spacing:-2.43px;line-height:1;color:#f8f1de;margin:12px 0;max-width:560px}",
  'main#main.dra-resource-directory .rd2 .rd2-hero h1:after{content:none}',
  "main#main.dra-resource-directory .rd2 .rd2-hero h1 em{color:#e3b876;font-style:italic;font-weight:600}",
  "main#main.dra-resource-directory .rd2 .rd2-hero p:not(.rd2-eyebrow){font:400 18px/1.65 Montserrat,Arial,sans-serif;color:#f4f0e9;max-width:520px;margin:17px 0 20px}",

  /* one gold button family (Tax Prep .btn-gold) */
  "main#main.dra-resource-directory .rd2 .rd2-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:800;font-size:19px;line-height:1.1;min-height:44px;padding:12px 24px;border-radius:6px;border:1px solid #f6e3b5;background:linear-gradient(180deg,#f0d49a,#c99a5c);color:#0b2340;text-decoration:none;box-shadow:0 10px 22px rgba(11,35,64,.22);transition:filter .18s ease,transform .18s ease,box-shadow .18s ease}",
  "main#main.dra-resource-directory .rd2 .rd2-btn:is(:hover,:focus-visible){filter:brightness(1.06);transform:translateY(-1px);box-shadow:0 14px 28px rgba(11,35,64,.28)}",

  /* products — Tax Prep .tp-smarter ivory parchment + .benefit cards */
  "main#main.dra-resource-directory .rd2 .rd2-products{background:radial-gradient(circle at 50% 0%,#fffdf8,#fbf3e7);color:#081833;padding:clamp(28px,2.4vw,36px) 0 clamp(26px,2.2vw,33px)}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head{margin:0 auto clamp(22px,2.4vw,32px);max-width:1000px;text-align:center}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2{display:flex;justify-content:center;align-items:center;gap:24px;font-size:clamp(34px,4.05vw,62px);font-weight:700;letter-spacing:-.035em;line-height:1.05;color:#081833;margin:0 0 18px}",
  'main#main.dra-resource-directory .rd2 .rd2-section-head h2:before,main#main.dra-resource-directory .rd2 .rd2-section-head h2:after{content:"";height:2px;background:#cba560;flex:1;max-width:98px}',
  "main#main.dra-resource-directory .rd2 .rd2-section-head p{font:400 16px/1.65 Montserrat,Arial,sans-serif;color:#00183d;margin:0 auto}",
  "main#main.dra-resource-directory .rd2 .rd2-product{background:linear-gradient(135deg,#fffdf9,#fcf0dd 48%,#fffbf5);border:1px solid #ebd7b7;border-radius:18px;box-shadow:inset 0 3px 4px #fff,inset 0 -3px 4px rgba(182,130,57,.5),0 2px 2px #aa773a,0 10px 16px -5px rgba(108,71,20,.392)}",
  "main#main.dra-resource-directory .rd2 .rd2-cover-art{background:transparent;padding:clamp(16px,2vw,26px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:25px clamp(20px,2.4vw,34px) 26px}",
  "main#main.dra-resource-directory .rd2 .rd2-product h3{font-size:clamp(24px,2.32vw,35px);font-weight:700;line-height:1.05;letter-spacing:-.025em;color:#081833;margin:0 0 10px}",
  "main#main.dra-resource-directory .rd2 .rd2-product p{font:500 18px/1.5 Montserrat,Arial,sans-serif;color:#081833;margin:0 0 16px}",

  /* band — Tax Prep .tp-filing-strip navy; vertical padding 20% tighter (53/54 -> 42/43 desktop, 30/32 -> 24/26 phone) */
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{background:#0b192e!important;color:#f4f0e9!important;border-top:1px solid #c3a36f!important;border-bottom:3px solid #c3a36f!important;padding:42px 0 43px!important}",
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead{display:inline-block;font:700 12px/1.4 Montserrat,Arial,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#d6c08f!important;border-bottom:3px solid #d6c08f;padding:0 0 6px;margin:0 0 14px!important}",
  'main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-lead:before{content:none}',
  'main#main.dra-resource-directory .rd2 .rd2-paths h2{font-family:"Cormorant Garamond",Georgia,serif!important;font-size:clamp(27px,3.3vw,39px)!important;font-weight:600!important;line-height:1.12!important;letter-spacing:-.035em!important;color:#f4f0e9!important;margin:0 auto 16px!important}',
  "main#main.dra-resource-directory .rd2 .rd2-paths .rd2-path-line{font:400 16px/1.65 Montserrat,Arial,sans-serif!important;color:#f4f0e9!important;max-width:520px!important;margin:0 auto 24px!important}",

  /* phone */
  "@media(max-width:830px){",
  "main#main.dra-resource-directory .rd2 .rd2-hero{min-height:0}",
  "main#main.dra-resource-directory .rd2 .rd2-hero-copy{width:100%;max-width:none}",
  "main#main.dra-resource-directory .rd2 .rd2-hero h1{font-size:clamp(32px,5.6vw,48px);letter-spacing:-1.6px}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2{font-size:clamp(28px,6.4vw,38px)}",
  "main#main.dra-resource-directory .rd2 .rd2-section-head h2:before,main#main.dra-resource-directory .rd2 .rd2-section-head h2:after{display:none}",
  "main#main.dra-resource-directory .rd2 .rd2-product{border-radius:16px}",
  "main#main.dra-resource-directory .rd2 .rd2-product-copy{padding:20px 18px 22px}",
  "main#main.dra-resource-directory .rd2 .rd2-product h3{font-size:clamp(20px,5.2vw,26px)}",
  "main#main.dra-resource-directory .rd2 .rd2-product p{font-size:16px}",
  "}",
  "@media(max-width:760px){",
  "main#main.dra-resource-directory .rd2 .rd2-paths.rd2-free{padding:24px 0 26px!important}",
  "}",
].join("");

const block = "<style>" + css + "</style>";
s = s.slice(0, st) + block + s.slice(en);
fs.writeFileSync(file, s);
console.log("ok: tax-prep match block installed,", css.length, "chars");
