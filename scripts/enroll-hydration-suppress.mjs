import fs from "node:fs";

const FILE = "src/components/DraPage.tsx";
let s = fs.readFileSync(FILE, "utf8");

const needle = "      <div\n        dangerouslySetInnerHTML={{";
const count = s.split(needle).length - 1;
if (count !== 1) {
  console.error("needle count", count);
  process.exit(1);
}

const replacement =
  "      <div\n" +
  "        // The mentorship-enroll page embeds a third-party booking widget whose\n" +
  "        // helper script rewrites the iframe attributes in the live DOM. React\n" +
  "        // would otherwise report that as a hydration mismatch for this block.\n" +
  '        suppressHydrationWarning={name === "tax-mentorship-enroll"}\n' +
  "        dangerouslySetInnerHTML={{";

s = s.replace(needle, replacement);
fs.writeFileSync(FILE, s);
console.log("patched");
