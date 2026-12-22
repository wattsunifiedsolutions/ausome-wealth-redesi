import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;
const report = [];

// ---- 1) Tax request form: make name / email / phone required ----
const formStart = s.indexOf('id="tax-request-form"');
if (formStart === -1) throw new Error("tax-request-form not found");
const formEnd = s.indexOf("</form>", formStart);
if (formEnd === -1) throw new Error("tax form end not found");
let form = s.slice(formStart, formEnd);

const req = [
  ['<input name="full_name" autocomplete="name"', "full_name"],
  ['<input type="email" name="email" autocomplete="email"', "email"],
  ['<input type="tel" name="phone" autocomplete="tel"', "phone"],
];
for (const [needle, label] of req) {
  const at = form.indexOf(needle);
  if (at === -1) throw new Error("field not found: " + label);
  const tagEnd = form.indexOf(">", at);
  if (form.slice(at, tagEnd).includes("required")) {
    report.push(`tax form: ${label} already required`);
    continue;
  }
  form = form.slice(0, tagEnd) + " required" + form.slice(tagEnd);
  report.push(`tax form: added required to ${label}`);
}
s = s.slice(0, formStart) + form + s.slice(formEnd);

// ---- 2) /credit-onboarding: dead iframe -> live onboarding form ----
const dead = 'src="https://funnel.downrightausomewealth.com/draft-onboarding-form"';
if (s.includes(dead)) {
  s = s.replace(dead, 'src="https://funnel.downrightausomewealth.com/onboarding"');
  report.push("credit-onboarding: iframe src -> /onboarding");
} else {
  report.push("credit-onboarding: dead src not found");
}

// ---- 3) /interior-review: relative thank-you.html -> /thank-you ----
if (s.includes('href="thank-you.html"')) {
  s = s.replaceAll('href="thank-you.html"', 'href="/thank-you"');
  report.push("interior-review: thank-you.html -> /thank-you");
} else {
  report.push("interior-review: thank-you.html not found");
}

if (s !== before) fs.writeFileSync(file, s);
console.log(report.join("\n"));
