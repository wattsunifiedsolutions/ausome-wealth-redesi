import fs from "fs";

const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");

// The old jotform URL (external CTA) — replace with internal route
const OLD = "https://form.jotform.com/drawtaxgroup/2027VIPWAITLIST";
const NEW = "/tax-waitlist.html";

// Count occurrences before
const before = (src.match(new RegExp(OLD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
console.log("Occurrences of jotform CTA before:", before);

// Simple global replace — the waitlist page form uses submit.jotform.com, NOT form.jotform.com,
// so this won't touch the form action inside the waitlist page.
src = src.split(OLD).join(NEW);

const after = (src.match(new RegExp(OLD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
console.log("Occurrences of jotform CTA after:", after);

// Verify the waitlist form action (submit.jotform.com) is intact
const formAction = src.includes("submit.jotform.com/submit/262826830689067");
console.log("Waitlist form action intact:", formAction);

fs.writeFileSync(path, src);
console.log("WROTE", path, src.length, "bytes");