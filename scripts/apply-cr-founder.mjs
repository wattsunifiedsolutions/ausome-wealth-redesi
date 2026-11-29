import { readFileSync, writeFileSync } from "fs";
const local = readFileSync("src/content/dra-pages.ts", "utf8");
const committed = readFileSync("/tmp/committed-dra.ts", "utf8");

// 1) Extract the committed chunk: scoped <style> + <section class="cr-founder">...</section>
const cssAnchor = committed.indexOf("#main.credit-services .cr-founder{");
if (cssAnchor < 0) { console.error("committed css anchor missing"); process.exit(1); }
const styleStart = committed.lastIndexOf("<style>", cssAnchor);
const htmlAnchor = committed.indexOf('<section class=\\"cr-founder\\"', styleStart);
if (htmlAnchor < 0) { console.error("committed cr-founder section missing"); process.exit(1); }
const secEnd = committed.indexOf("</section>", htmlAnchor) + "</section>".length;
const chunk = committed.slice(styleStart, secEnd);
console.log("committed chunk chars:", chunk.length);

// 2) Locate the current What We Do section locally
const marker = '<section class=\\"band-white\\"><div class=\\"wrap\\"><div class=\\"eyebrow\\">What We Do</div>';
const start = local.indexOf(marker);
if (start < 0) { console.error("current What We Do section not found"); process.exit(1); }
const end = local.indexOf("</section>", start) + "</section>".length;
const old = local.slice(start, end);
console.log("old section chars:", old.length);
if (!old.includes("high credit repair fees")) { console.error("unexpected section content"); process.exit(1); }

// 3) Replace, then point the portrait at the immutable raw URL
let next = local.slice(0, start) + chunk + local.slice(end);
const REPO = "https://raw.githubusercontent.com/wattsunifiedsolutions/ausome-wealth-redesi/8f0611df04a31db96ee84ad83467ceb4c9f9c216";
next = next.replace(
  'src=\\"/assets/credit-deneshia-original.webp\\"',
  'src=\\"' + REPO + '/public/assets/credit-deneshia-original.webp\\"',
);
writeFileSync("src/content/dra-pages.ts", next);
console.log("portrait URL:", next.includes(REPO + "/public/assets/credit-deneshia-original.webp") ? "raw URL wired" : "FAILED");
console.log("old removed:", !next.includes("high credit repair fees"));
console.log("new heading present:", next.includes("Credit guidance without judgment"));
console.log("kicker present:", next.includes("What We Do"));
