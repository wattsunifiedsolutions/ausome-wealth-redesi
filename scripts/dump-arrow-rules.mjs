import fs from "node:fs";

const s = fs.readFileSync("src/content/dra-pages.ts", "utf8");
const needles = [
  "tp-step-arrow",
  "dra-service-arrow",
  "service-arrow",
  "nav-drop .caret",
];

for (const n of needles) {
  let idx = -1;
  console.log(`\n########## ${n}`);
  while ((idx = s.indexOf(n, idx + 1)) !== -1) {
    // widen to the enclosing rule: back to previous "}" or newline, forward to next "}"
    let start = idx;
    while (start > 0 && s[start] !== "}" && s[start] !== "\n" && idx - start < 260) start--;
    let end = idx;
    while (end < s.length && s[end] !== "}" && end - idx < 260) end++;
    console.log("RULE: " + JSON.stringify(s.slice(start + 1, end + 1)));
  }
}
