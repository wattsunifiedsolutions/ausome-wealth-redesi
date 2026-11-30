import fs from "fs";

const f = "src/content/dra-pages.ts";
let s = fs.readFileSync(f, "utf8");

// The exact home-page header, escaped for a single-quoted TS string.
const homeHeader =
  '<header class=\\"dra-header\\"><div class=\\"dra-header-inner\\"><a class=\\"brand\\" href=\\"/\\"><img src=\\"/assets/dra-nav-logo.webp\\" alt=\\"DRA Tax &amp; Financial Solutions logo\\" decoding=\\"async\\"></a><nav aria-label=\\"Main navigation\\"><a href=\\"/\\">Home</a><a href=\\"/credit-resources.html\\">Credit Services</a><a href=\\"/tax-services.html\\">Tax Preparation</a><a href=\\"/tax-mentorship.html\\">Tax Mentorship</a><a href=\\"/about.html\\">About</a></nav></div></header>';

// 1) credit-resources: replace the dra-unified-nav header with the home header.
const crStart = s.indexOf('"credit-resources":');
const crSq = s.indexOf("html: '", crStart) + 7;
const crHdrStart = s.indexOf('<header class=\\"dra-header dra-unified-nav\\">', crSq);
const crHdrEnd = s.indexOf("</header>", crHdrStart) + 9;
if (crHdrStart < 0 || crHdrEnd <= 9) {
  console.error("credit-resources header not found");
  process.exit(1);
}
const crOld = s.slice(crHdrStart, crHdrEnd);
s = s.slice(0, crHdrStart) + homeHeader + s.slice(crHdrEnd);
console.log("credit-resources header replaced, old len:", crOld.length);

// 2) credit-repair: replace the diy-topbar header with the home header.
const drStart = s.indexOf('"credit-repair":');
const drSq = s.indexOf("html: '", drStart) + 7;
const drHdrStart = s.indexOf("<header", drSq);
const drHdrEnd = s.indexOf("</header>", drHdrStart) + 9;
if (drHdrStart < 0 || drHdrEnd <= 9) {
  console.error("credit-repair header not found");
  process.exit(1);
}
const drOld = s.slice(drHdrStart, drHdrEnd);
s = s.slice(0, drHdrStart) + homeHeader + s.slice(drHdrEnd);
console.log("credit-repair header replaced, old len:", drOld.length);

fs.writeFileSync(f, s, "utf8");
console.log("done");
