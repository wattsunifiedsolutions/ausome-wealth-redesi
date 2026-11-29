import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");
const before = s;

// Map the committed asset filenames to their exact committed file bytes
// (persisted in cloud storage, since the sandbox blocks binary ingress).
s = s.split("/assets/credit-client-hero.webp").join("https://vibe.filesafe.space/1795100135767119492/assets/fcc32b90-e60d-4e88-a137-7fca048b40d9.webp");
s = s.split("/assets/credit-band-0.webp").join("https://vibe.filesafe.space/1795100135767119492/assets/32c90fbf-da11-42db-a0df-44c8cf4ca508.webp");
s = s.split("/assets/credit-band-1.webp").join("https://vibe.filesafe.space/1795100135767119492/assets/b4415ed4-ee4e-4e4a-8d9d-4b945be36232.webp");

writeFileSync(path, s);
console.log("asset refs updated:", before !== s);
