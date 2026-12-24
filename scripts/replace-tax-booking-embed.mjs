// Swap the Tax Preparation page's embedded booking calendar to the new
// scheduler (B5d5AOHO9HgFuGtiXQBC). Section markup, heading and spacing are
// untouched — only the iframe src/id change.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");

const FROM =
  '<iframe src="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" allow="payment" style="width:100%;border:none;overflow:hidden" scrolling="no" id="Eo6P4A5bLSnnPldXZ38e_1797886426373" title="Book a Tax Consultation calendar"></iframe>';
const TO =
  '<iframe src="https://draw.downrightausomewealth.com/widget/booking/B5d5AOHO9HgFuGtiXQBC" allow="payment" style="width:100%;border:none;overflow:hidden" scrolling="no" id="B5d5AOHO9HgFuGtiXQBC_1798070405972" title="Book a Tax Consultation calendar"></iframe>';

if (src.includes(TO)) {
  console.log("already replaced");
  process.exit(0);
}
if (!src.includes(FROM)) throw new Error("tax booking iframe not found");

src = src.replace(FROM, TO);
writeFileSync(FILE, src);
console.log("ok");
