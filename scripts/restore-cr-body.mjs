import fs from "fs";

const draftPath = "src/content/dra-pages.ts";
const githubPath = "/tmp/cr-9c4af568.ts";

const draft = fs.readFileSync(draftPath, "utf8");
const github = fs.readFileSync(githubPath, "utf8");

function extractHtml(src, key) {
  const idx = src.indexOf('"' + key + '"');
  if (idx < 0) throw new Error("key " + key + " not found");
  const htmlIdx = src.indexOf("html:", idx);
  const endMarker = src.indexOf("\n    },", htmlIdx);
  const seg = src.slice(htmlIdx, endMarker);
  const lastQuote = seg.lastIndexOf("'");
  return seg.slice(6, lastQuote);
}

const ghRaw = extractHtml(github, "credit-resources");
const ghMainIdx = ghRaw.indexOf("<main");
const ghFooterEnd = ghRaw.indexOf("</footer>") + "</footer>".length;
const ghBody = ghRaw.slice(ghMainIdx, ghFooterEnd);

const drRaw = extractHtml(draft, "credit-resources");
const drMainIdx = drRaw.indexOf("<main");
const drFooterEnd = drRaw.indexOf("</footer>") + "</footer>".length;
const drBody = drRaw.slice(drMainIdx, drFooterEnd);

console.log("github body len", ghBody.length);
console.log("draft body len", drBody.length);

const checks = [
  "Take Control of Your Credit",
  "Where Do You Want to Start?",
  "Credit guidance without judgment",
  "How Our DIY Program Works",
  "Why Choose DIY Credit Repair",
  "Prefer We Handle",
  "Explore Our",
  "Resource Library",
  "Your Credit Journey",
  "Starts Here",
  "Get a Free Credit Analysis",
];
for (const c of checks) {
  console.log("  gh check", JSON.stringify(c), ghBody.indexOf(c) >= 0 ? "OK" : "MISSING");
}

const newRaw = drRaw.slice(0, drMainIdx) + ghBody + drRaw.slice(drFooterEnd);

if (draft.indexOf(drRaw) < 0) throw new Error("draft body content not found verbatim");

const newDraft = draft.replace(drRaw, newRaw);

const keyCount = (newDraft.match(/^\s+[a-zA-Z"-]+:\s*\{/gm) || []).length;
console.log("new draft key count", keyCount);

fs.writeFileSync(draftPath, newDraft);
console.log("WROTE", draftPath, newDraft.length, "bytes");
