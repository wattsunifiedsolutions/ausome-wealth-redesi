import fs from "fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

// Locate the credit-resources html string span.
const crStart = s.indexOf('"credit-resources":');
const htmlKey = s.indexOf("html: '", crStart);
const htmlContentStart = htmlKey + 7; // after html: '

// The credit html string ends at </footer>' — find the ' right after </footer>
// (the footer-compact portion came from the original and is contiguous).
const footerTag = "</footer>";
let searchFrom = htmlContentStart;
let closeQuote = -1;
// Find the </footer> that belongs to the credit page (before the tax-mentorship entry)
const tmStart = s.indexOf('"tax-mentorship":', htmlContentStart);
const footerIdx = s.indexOf(footerTag, htmlContentStart);
if (footerIdx === -1 || footerIdx > tmStart) {
  console.error("could not find credit footer", footerIdx, tmStart);
  process.exit(1);
}
// The closing quote is the ' immediately after </footer>
closeQuote = s.indexOf("'", footerIdx + footerTag.length);
if (closeQuote === -1 || closeQuote > tmStart) {
  console.error("could not find closing quote");
  process.exit(1);
}

const htmlContent = s.slice(htmlContentStart, closeQuote);
console.log("html content length:", htmlContent.length);
console.log("real newlines in span:", (htmlContent.match(/\n/g) || []).length);

// Convert real newlines to the two-char escape \n
const fixed = htmlContent.replace(/\n/g, "\\n");
// Also escape any real single quotes that are not already escaped.
// (Our new content used \" for apostrophes, so there should be none, but guard anyway:
//  only escape a ' that is not preceded by a backslash.)
const fixed2 = fixed.replace(/(?<!\\)'/g, "\\'");

const newFile = s.slice(0, htmlContentStart) + fixed2 + s.slice(closeQuote);
fs.writeFileSync(file, newFile, "utf8");

// Verify
const v = fs.readFileSync(file, "utf8");
const vStart = v.indexOf('"credit-resources":');
const vEnd = v.indexOf('"tax-mentorship":');
const vBlock = v.slice(vStart, vEnd);
console.log("real newlines remaining in block:", (vBlock.match(/\n/g) || []).length);
console.log("cr-hero present:", vBlock.includes("cr-hero"));
console.log("CREDIT RESOURCES pill:", vBlock.includes("cr-hero-pill"));
console.log("navy headline:", vBlock.includes("color:var(--cs-navy)"));
console.log("pathways white cards:", vBlock.includes("background:#fff;border:1px solid var(--cs-line)"));
console.log("what we do light blue:", vBlock.includes("background:var(--cs-blue)"));
console.log("gold divider:", vBlock.includes("border-left:2px solid var(--cs-gold)"));
console.log("portrait.webp:", vBlock.includes("/assets/portrait.webp"));
console.log("Credit Repair Services removed:", !vBlock.includes("Credit Repair Services."));
console.log("dra-conv removed:", !vBlock.includes("dra-conv"));
console.log("why choose items:", vBlock.includes("cr-why-item"));
console.log("prefer light blue:", vBlock.includes("background:var(--cs-blue);border-radius:14px"));
console.log("closing navy:", vBlock.includes("background:var(--cs-navy);color:#fff;padding:clamp(48px"));
console.log("closing white btn:", vBlock.includes("background:#fff;color:var(--cs-navy)"));
console.log("no house photo:", !vBlock.includes("dfbe49cf-8b16-4911-b2fb-7ecb4be00389.webp"));
console.log("header intact:", vBlock.includes("dra-unified-nav"));
console.log("Let's Talk intact:", vBlock.includes("Let\\'s Talk"));
console.log("footer intact:", vBlock.includes("footer-compact"));
console.log("phone intact:", vBlock.includes("470-516-1141"));
console.log("email intact:", vBlock.includes("admin@downrightausomewealth.com"));
