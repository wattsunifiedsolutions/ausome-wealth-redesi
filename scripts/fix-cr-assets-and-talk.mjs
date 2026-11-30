import fs from "fs";

const path = "src/content/dra-pages.ts";
const s = fs.readFileSync(path, "utf8");
const lines = s.split("\n");
const idx = 115; // html string is line 116 (index 115); key is line 114
if (!/^\s*"credit-resources":\s*\{/.test(lines[113])) {
  console.error("line 114 is not credit-resources key; got:", JSON.stringify(lines[113]));
  process.exit(1);
}
let line = lines[idx];
if (!line.startsWith("    html: '<style>")) {
  console.error("line 116 is not the html string start; got:", JSON.stringify(line.slice(0, 40)));
  process.exit(1);
}

const heroUrl = "https://vibe.filesafe.space/1795100135767119492/assets/2b2136db-c544-4e15-b6eb-aaebf1e72740.webp";
const band0Url = "https://vibe.filesafe.space/1795100135767119492/assets/03794ff6-9d86-4518-991c-3b5617de0fba.webp";
const band1Url = "https://vibe.filesafe.space/1795100135767119492/assets/e755340f-e8a4-4977-aa1f-ec1daa6805b0.webp";

// 1. Replace the three local asset references with hosted URLs (exact bytes,
//    no re-encode/rename). Only on this line (credit-resources block).
line = line.split("/assets/credit-client-hero.webp").join(heroUrl);
line = line.split("/assets/credit-band-0.webp").join(band0Url);
line = line.split("/assets/credit-band-1.webp").join(band1Url);

if (
  line.includes("/assets/credit-client-hero.webp") ||
  line.includes("/assets/credit-band-0.webp") ||
  line.includes("/assets/credit-band-1.webp")
) {
  console.error("local asset refs remain");
  process.exit(1);
}

// 2. Add a scoped .dra-nav-cta rule so "Let's Talk" reads gold on the navy
//    header. Anchor it right after the first .dra-unified-links rule; if that
//    anchor is missing, fall back to appending before the closing </style>.
const navRule = ".dra-nav-cta{color:#D6C08F;font-weight:700;text-decoration:none}\\n  .dra-nav-cta:hover{color:#E6CA92}\\n  ";
const anchor = ".dra-unified-links{";
let inserted = false;
if (line.includes(anchor)) {
  line = line.replace(anchor, navRule + anchor);
  inserted = true;
}
if (!inserted) {
  const closeStyle = "</style>";
  line = line.replace(closeStyle, "\\n  " + navRule + closeStyle);
}

lines[idx] = line;
fs.writeFileSync(path, lines.join("\n"));

// Verify
const out = fs.readFileSync(path, "utf8");
const outLines = out.split("\n");
console.log("hero url present:", outLines[115].includes(heroUrl));
console.log("band0 url present:", outLines[115].includes(band0Url));
console.log("band1 url present:", outLines[115].includes(band1Url));
console.log("no local credit webp refs:", !/\/assets\/credit-(client-hero|band-0|band-1)\.webp/.test(out));
console.log("dra-nav-cta rule present:", outLines[115].includes(".dra-nav-cta{color:#D6C08F"));
console.log("Let's Talk still present:", outLines[115].includes("Let\\'s Talk"));
console.log("Let's Talk href unchanged:", outLines[115].includes("/contact.html\\\">Let\\'s Talk"));
console.log("page entry count:", (out.match(/^\s*"[a-z0-9-]+":\s*\{/gm) || []).length);
console.log("export const pages present:", /^\s*export const pages\s*[=:]/m.test(out));