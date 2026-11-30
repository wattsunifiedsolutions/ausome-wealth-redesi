import fs from "fs";

const f = "src/content/dra-pages.ts";
let s = fs.readFileSync(f, "utf8");

// The CTA label "Let's Talk" currently has a literal apostrophe inside the
// single-quoted TS html string, which terminates the string early. Replace
// the literal apostrophe with an escaped one (\').
const before = s;
s = s.replace(">Let's Talk</a>", ">Let\\'s Talk</a>");

if (s === before) {
  console.error("no replacement made");
  process.exit(1);
}

fs.writeFileSync(f, s, "utf8");
console.log("escaped apostrophe in Let's Talk CTA");