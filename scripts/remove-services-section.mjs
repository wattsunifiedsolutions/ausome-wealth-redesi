import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

// Only operate inside the "credit-resources" page block.
const key = '"credit-resources": {';
const crStart = s.indexOf(key);
if (crStart < 0) { console.error("credit-resources page not found"); process.exit(1); }
const crEnd = s.indexOf("\n  },", crStart);
if (crEnd < 0) { console.error("credit-resources block end not found"); process.exit(1); }
const block = s.slice(crStart, crEnd);

// Find the standalone Services section: <section class="band-ivory">...<div class="wrap">...<div class="eyebrow">Services</div> ... </section>
const anchor = '<section class=\\"band-ivory\\"><div class=\\"wrap\\"><div class=\\"eyebrow\\">Services</div>';
const start = block.indexOf(anchor);
if (start < 0) { console.error("Standalone Services section not found in credit-resources"); process.exit(1); }
const end = block.indexOf("</section>", start) + "</section>".length;
const removed = block.slice(start, end);
console.log("removed chars:", removed.length);
console.log("removed preview:", removed.slice(0, 160).replace(/\\n/g, " "));

// Sanity: the removed chunk must contain the Services eyebrow only once and not be a huge chunk
if (!removed.includes('eyebrow\\">Services</div>')) { console.error("unexpected content"); process.exit(1); }

const newBlock = block.slice(0, start) + block.slice(end);
const next = s.slice(0, crStart) + newBlock + s.slice(crEnd);
writeFileSync(path, next);

// Verify
const after = readFileSync(path, "utf8");
const afterBlock = after.slice(after.indexOf(key));
console.log("services eyebrow still present in cr?", /eyebrow\\">Services<\/div>/.test(afterBlock));
console.log("credit-pathways present in cr?", afterBlock.includes("credit-pathways"));
console.log("cr-founder present in cr?", afterBlock.includes("cr-founder"));
console.log("written");