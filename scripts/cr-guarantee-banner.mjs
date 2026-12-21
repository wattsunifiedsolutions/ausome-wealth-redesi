import fs from "fs";

const F = "src/content/dra-pages.ts";
let s = fs.readFileSync(F, "utf8");

const guarantee =
  '<p class="dcf-select-guarantee">💰 120-Day Money-Back Guarantee — If no results are achieved within 120 days, we\\\'ll refund your investment.</p>';
const styleAnchor = '</style><div class="dcf-select-grid">';
const noteAnchor =
  '</article></div><p class="dcf-note" style="max-width:840px;margin:18px auto;text-align:center;color:#17283a">Credit monitoring is outsourced';

const count = (hay, needle) => hay.split(needle).length - 1;
console.log("guarantee:", count(s, guarantee));
console.log("styleAnchor:", count(s, styleAnchor));
console.log("noteAnchor:", count(s, noteAnchor));

if (count(s, guarantee) !== 1 || count(s, styleAnchor) !== 1 || count(s, noteAnchor) !== 1) {
  console.log("ABORT: anchors not unique");
  process.exit(1);
}

// 1) Remove the guarantee callout from inside The Prestige Package card.
s = s.replace(guarantee, "");

// 2) Add banner CSS to the pricing style block.
const css =
  ".dra-credit-funnel #credit-plans .dcf-guarantee-banner{margin:24px auto 0;max-width:840px;padding:16px 24px;border:1px solid #c2a166;border-radius:12px;background:linear-gradient(180deg,#fdf8ee,#f6ead4);color:#102038;font-size:15px;line-height:1.55;text-align:center;box-shadow:0 6px 18px rgba(122,83,35,.08)}.dra-credit-funnel #credit-plans .dcf-guarantee-banner strong{color:#916329}@media(max-width:650px){.dra-credit-funnel #credit-plans .dcf-guarantee-banner{margin-top:20px;padding:14px 16px;font-size:14px;line-height:1.5}}";
s = s.replace(styleAnchor, css + styleAnchor);

// 3) Insert the centered banner between the card grid and the monitoring note.
const banner =
  '<p class="dcf-guarantee-banner">💰 120-Day Money-Back Guarantee — If no results are achieved within 120 days, we\\\'ll refund your investment. Applies to all full-service credit restoration packages.</p>';
s = s.replace(noteAnchor, '</article></div>' + banner + '<p class="dcf-note" style="max-width:840px;margin:18px auto;text-align:center;color:#17283a">Credit monitoring is outsourced');

fs.writeFileSync(F, s);

const v = fs.readFileSync(F, "utf8");
console.log("--- verify ---");
console.log("old in-card guarantee gone:", !v.includes(guarantee));
console.log("banner present:", v.includes("dcf-guarantee-banner"));
console.log("banner text:", v.includes("Applies to all full-service credit restoration packages."));
console.log("prestige card intact:", v.includes("$187 Enrollment Fee + $167/Month"));
console.log("legacy intact:", v.includes("$387 Enrollment Fee / $167/Month"));
console.log("alliance intact:", v.includes("$587 Registration / $287 Monthly"));
console.log("monitoring note intact:", v.includes("Credit monitoring is outsourced through MyFreeScoreNow"));
console.log("banner before note:", v.indexOf("dcf-guarantee-banner") < v.indexOf("Credit monitoring is outsourced through MyFreeScoreNow"));
