import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const bad = 'title: "Down Right Ausome Wealth | Tax,html: ' + "'<style>";
const good =
  'title: "Down Right Ausome Wealth | Tax, Credit, and Financial Solutions in Buford, GA",\n    html: ' +
  "'<style>";

if (!s.includes(bad)) {
  console.log("pattern not found");
  process.exit(1);
}
const count = s.split(bad).length - 1;
s = s.replace(bad, good);
fs.writeFileSync(file, s);
console.log("fixed occurrences:", count);
