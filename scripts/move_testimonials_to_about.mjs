import ts from "typescript";
import fs from "fs";

const file = "src/content/dra-pages.ts";
const raw = fs.readFileSync(file, "utf8");
const src = ts.createSourceFile(file, raw, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function nameOf(n) {
  if (!n) return null;
  if (ts.isStringLiteral(n) || ts.isIdentifier(n)) return n.text;
  return null;
}

let aboutNode = null;
let testimonialsProp = null;
let pagesObject = null;

function visit(node) {
  if (ts.isPropertyAssignment(node)) {
    const key = nameOf(node.name);
    if (key === "about" && ts.isObjectLiteralExpression(node.initializer)) {
      for (const p of node.initializer.properties) {
        if (ts.isPropertyAssignment(p) && nameOf(p.name) === "html") aboutNode = p.initializer;
      }
    }
    if (key === "testimonials" && ts.isObjectLiteralExpression(node.initializer)) {
      testimonialsProp = node;
    }
  }
  ts.forEachChild(node, visit);
}
visit(src);

if (!aboutNode) throw new Error("about html literal not found");
if (!testimonialsProp) throw new Error("testimonials entry not found");

const aboutText = aboutNode.text;
const testiText = (() => {
  for (const p of testimonialsProp.initializer.properties) {
    if (ts.isPropertyAssignment(p) && nameOf(p.name) === "html") return p.initializer.text;
  }
  return "";
})();

// ---- extract exact testimonial cards ----
const cards = [...testiText.matchAll(/<article class="dra-success-card"[\s\S]*?<\/article>/g)].map(
  (m) => m[0],
);
if (cards.length !== 3) throw new Error("expected 3 testimonial cards, got " + cards.length);

// ---- extract exact report images ----
const gridStart = testiText.indexOf('class="dra-source-report-grid"');
const gridEnd = testiText.indexOf("</div>", gridStart);
const gridHtml = testiText.slice(gridStart, gridEnd);
const imgs = [...gridHtml.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
if (imgs.length !== 4) throw new Error("expected 4 report images, got " + imgs.length);

// ---- rebuild cards with About-scoped classes, content untouched ----
const rebuilt = cards
  .map((c) =>
    c
      .replace(/class="dra-success-card"/, 'class="ab-result-card"')
      .replace(/class="dra-success-stars"/, 'class="ab-result-stars"')
      .replace(/class="dra-success-quote"/, 'class="ab-result-quote"')
      .replace(/class="dra-success-meta"/, 'class="ab-result-meta"')
      .replace(/class="dra-success-score"/, 'class="ab-result-score"')
      .replace(/class="dra-success-date"/, 'class="ab-result-date"'),
  )
  .join("\n");

const css = `<style>
#main .ab-results{position:relative;isolation:isolate;overflow:hidden;scroll-margin-top:96px;background:#FBF8F1;color:#0B192C;padding:clamp(34px,5vw,66px) clamp(20px,5vw,64px);border-block:1px solid #E4D8BF}
#main .ab-results::before,#main .ab-results::after{content:"";position:absolute;width:165px;height:1px;background:rgba(184,146,74,.35);box-shadow:0 8px rgba(184,146,74,.35),0 -8px rgba(184,146,74,.35);transform:rotate(-46deg);pointer-events:none;z-index:0}
#main .ab-results::before{left:-42px;top:42px}
#main .ab-results::after{right:-42px;bottom:42px}
#main .ab-results-wrap{position:relative;z-index:1;max-width:1120px;margin:auto}
#main .ab-results-head{text-align:center;margin:0 0 clamp(22px,3vw,34px)}
#main .ab-results h2{font:700 clamp(30px,4vw,46px)/1.08 Georgia,serif;color:#0B192C;margin:0 0 10px}
#main .ab-results-sub{margin:0 auto;max-width:52ch;color:#48566a;font-size:clamp(14px,1.5vw,17px);line-height:1.55}
#main .ab-results-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2vw,22px);align-items:stretch}
#main .ab-result-card{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid #E5DED1;border-top:3px solid #C9A14A;border-radius:12px;padding:clamp(18px,2.4vw,26px);box-shadow:0 6px 18px rgba(0,24,61,.07)}
#main .ab-result-stars{color:#C9A14A;font-size:17px;letter-spacing:2px;line-height:1}
#main .ab-result-quote{margin:0;flex:1}
#main .ab-result-quote p{margin:0;font:italic 400 clamp(14px,1.45vw,16px)/1.62 Georgia,"Noto Serif Display",serif;color:#1c2d42}
#main .ab-result-meta{display:flex;flex-direction:column;gap:3px;border-top:1px solid #ECE3D3;padding-top:12px}
#main .ab-result-meta strong{font:700 15px/1.3 Montserrat,Arial,sans-serif;color:#001B3D}
#main .ab-result-score{font:600 13px/1.4 Montserrat,Arial,sans-serif;color:#48566a}
#main .ab-result-date{font:400 12px/1.4 Montserrat,Arial,sans-serif;color:#8a93a0}
#main .ab-results-reports{margin-top:clamp(26px,4vw,44px);padding-top:clamp(22px,3vw,34px);border-top:1px solid #E4D8BF}
#main .ab-results-reports h3{font:700 clamp(20px,2.4vw,28px)/1.15 Georgia,serif;color:#0B192C;text-align:center;margin:0 0 6px}
#main .ab-results-reports p{text-align:center;color:#48566a;font-size:14px;line-height:1.5;margin:0 0 20px}
#main .ab-results-report-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.8vw,20px)}
#main .ab-results-report-grid img{display:block;width:100%;height:auto;border:1px solid #E5DED1;border-top:3px solid #C9A14A;border-radius:10px;padding:10px;background:#fff;box-shadow:0 4px 14px rgba(0,24,61,.06)}
@media(max-width:900px){#main .ab-results-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#main .ab-results-report-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){#main .ab-results-grid{grid-template-columns:minmax(0,1fr)}#main .ab-results-report-grid{grid-template-columns:minmax(0,1fr)}#main .ab-results::before,#main .ab-results::after{display:none}}
</style>`;

const section = `${css}<section class="ab-results" id="results" aria-labelledby="ab-results-title"><div class="ab-results-wrap"><div class="ab-results-head"><h2 id="ab-results-title">Deneshia\u2019s Results</h2><p class="ab-results-sub">Real people, real progress, with a clear plan</p></div><div class="ab-results-grid">
${rebuilt}
</div><div class="ab-results-reports"><h3>Credit Report Examples</h3><p>Individual client examples. Outcomes vary, and scores or lender approvals are not guaranteed.</p><div class="ab-results-report-grid">${imgs.join("")}</div></div></div></section>`;

// ---- splice into about html ----
const anchor = '<section class="dra-about-services"';
const at = aboutText.indexOf(anchor);
if (at < 0) throw new Error("about-services anchor not found");
if (aboutText.includes('id="results"')) throw new Error("results section already present");
const newAbout = aboutText.slice(0, at) + section + aboutText.slice(at);

// ---- apply text-level replacements across the whole file ----
let out = raw;

// 1) about html literal -> JSON.stringify(newAbout)
const aboutStart = aboutNode.getStart(src);
const aboutEnd = aboutNode.getEnd();
out = out.slice(0, aboutStart) + JSON.stringify(newAbout) + out.slice(aboutEnd);

// Re-parse after the first replacement so later offsets are correct.
const src2 = ts.createSourceFile(file, out, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let testiNode2 = null;
function visit2(node) {
  if (ts.isPropertyAssignment(node) && nameOf(node.name) === "testimonials" && ts.isObjectLiteralExpression(node.initializer)) {
    testiNode2 = node;
  }
  ts.forEachChild(node, visit2);
}
visit2(src2);
if (!testiNode2) throw new Error("testimonials entry lost after first edit");

// 2) remove the testimonials entry (with its trailing comma)
let s = testiNode2.getStart(src2);
let e = testiNode2.getEnd();
// swallow following comma + whitespace
const after = out.slice(e);
const commaMatch = after.match(/^\s*,\s*/);
if (commaMatch) e += commaMatch[0].length;
out = out.slice(0, s) + out.slice(e);

// 3) footer anchors -> removed
const anchorVariants = [
  '<a href="/testimonials">Testimonials</a>',
  '<a href="testimonials">Testimonials</a>',
  '<li><a href="/testimonials">Testimonials</a></li>',
];
for (const v of anchorVariants) {
  out = out.split(v).join("");
}

// 4) credit-repair body link -> /about#results
out = out.split('href="/testimonials">View more client stories.').join('href="/about#results">View more client stories.');

fs.writeFileSync(file, out);
console.log("about html len", aboutText.length, "->", newAbout.length);
console.log("file len", raw.length, "->", out.length);
console.log("remaining /testimonials refs:", (out.match(/\/testimonials/g) || []).length);
