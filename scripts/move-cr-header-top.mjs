import fs from "fs";

const f = "src/content/dra-pages.ts";
let s = fs.readFileSync(f, "utf8");

const homeHeader =
  '<header class=\\"dra-header\\"><div class=\\"dra-header-inner\\"><a class=\\"brand\\" href=\\"/\\"><img src=\\"/assets/dra-nav-logo.webp\\" alt=\\"DRA Tax &amp; Financial Solutions logo\\" decoding=\\"async\\"></a><nav aria-label=\\"Main navigation\\"><a href=\\"/\\">Home</a><a href=\\"/credit-resources.html\\">Credit Services</a><a href=\\"/tax-services.html\\">Tax Preparation</a><a href=\\"/tax-mentorship.html\\">Tax Mentorship</a><a href=\\"/about.html\\">About</a></nav></div></header>';

// credit-repair: remove the misplaced header from inside diy-hero, then place
// it at the very top (right after the skip-link, before <style>).
const drStart = s.indexOf('"credit-repair":');
const drSq = s.indexOf("html: '", drStart) + 7;

const hdrStr = homeHeader;
const hdrPos = s.indexOf(hdrStr, drSq);
if (hdrPos < 0) {
  console.error("credit-repair header not found");
  process.exit(1);
}
// Remove the header from its current (misplaced) location.
s = s.slice(0, hdrPos) + s.slice(hdrPos + hdrStr.length);

// Re-find the page start (offsets shifted after removal).
const drSq2 = s.indexOf("html: '", drStart) + 7;
const skipLink = '<a class=\\"skip-link\\" href=\\"#main\\">Skip to content</a>';
const skipPos = s.indexOf(skipLink, drSq2);
if (skipPos < 0) {
  console.error("skip-link not found");
  process.exit(1);
}
// Insert the header right after the skip-link.
const insertAt = skipPos + skipLink.length;
s = s.slice(0, insertAt) + "\n" + hdrStr + s.slice(insertAt);

fs.writeFileSync(f, s, "utf8");
console.log("credit-repair header moved to top");
