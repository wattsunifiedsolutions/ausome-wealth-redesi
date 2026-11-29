import { readFileSync } from "fs";
const s = readFileSync("src/content/dra-pages.ts", "utf8");
const i = s.indexOf('"credit-resources":');
const j = s.slice(i + 3).indexOf('\n  "');
const block = s.slice(i, i + 3 + j);

// 1) copy strings (allow <em> split)
console.log("Take Control of Your Credit :", block.includes("Take Control of Your Credit"));
console.log("Explore Our <em>Resource Library</em> :", block.includes("Explore Our <em>Resource Library</em>"));
console.log("Your Credit Journey <em>Starts Here.</em> :", block.includes("Your Credit Journey <em>Starts Here.</em>"));

// 2) assets reachable from cloud URLs
const urls = [
  "https://vibe.filesafe.space/1795100135767119492/assets/fcc32b90-e60d-4e88-a137-7fca048b40d9.webp",
  "https://vibe.filesafe.space/1795100135767119492/assets/32c90fbf-da11-42db-a0df-44c8cf4ca508.webp",
  "https://vibe.filesafe.space/1795100135767119492/assets/b4415ed4-ee4e-4e4a-8d9d-4b945be36232.webp",
];
for (const u of urls) {
  const ok = block.includes(u);
  console.log((ok ? "OK  " : "MISS") + " asset " + u.split("/").pop());
}
// any leftover local refs?
console.log("leftover /assets/credit-* refs:", (block.match(/\/assets\/credit-/g) || []).length);
