import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

// The global hero rule in dra-page-styles.ts forces ivory text on any
// `main > section:first-of-type:has(img) h1` (meant for dark photo heroes).
// The checkout hero contains only the DRA logo on a light cream panel, so the
// headline and subcopy were rendered ivory-on-cream (unreadable). Restore the
// page's own navy/charcoal colors with !important so they win.
const pairs = [
  [
    ".cc-hero h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,4.5vw,46px);line-height:1.08;margin:10px auto;color:#13243d}",
    ".cc-hero h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,4.5vw,46px);line-height:1.08;margin:10px auto;color:#13243d!important;text-shadow:none!important;-webkit-text-fill-color:#13243d!important}",
  ],
  [
    ".cc-hero p{max-width:760px;margin:0 auto;color:#43536a;font-size:16px;line-height:1.55}",
    ".cc-hero p{max-width:760px;margin:0 auto;color:#43536a!important;font-size:16px;line-height:1.55;text-shadow:none!important;-webkit-text-fill-color:#43536a!important}",
  ],
];

for (const [from, to] of pairs) {
  if (!s.includes(from)) throw new Error("target not found: " + from.slice(0, 60));
  s = s.split(from).join(to);
}

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("checkout hero contrast restored");
