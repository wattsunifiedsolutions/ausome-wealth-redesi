import fs from "fs";
const src = fs.readFileSync("src/content/dra-pages.ts","utf8");
const start = src.indexOf('"credit-repair": {');
const entry = src.slice(start, start+161597);
// decode escaped newlines for readability
const d = entry.replace(/\\\\n/g,"\n").replace(/\\n/g,"\n");
const lines = d.split("\n");
lines.forEach((l,i)=>{
  if(/dcf-hero|dcf-actions|dcf-trust|dcf-btn/.test(l)) console.log(i+": "+l.trim().slice(0,400));
});
