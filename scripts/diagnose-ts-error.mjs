import fs from "fs";

const content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const lines = content.split("\n");

console.log("Line 117 snippet around character 13480:");
const line117 = lines[116]; // 0-indexed
console.log("Line 117 length:", line117.length);
console.log(line117.slice(13440, 13520));

console.log("Line 117 snippet around character 34067:");
console.log(line117.slice(34040, 34120));
