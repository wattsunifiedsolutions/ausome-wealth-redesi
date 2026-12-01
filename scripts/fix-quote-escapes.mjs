import fs from "fs";

const content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");
const lines = content.split("\n");
const line117 = lines[116];

// The error was:
// font-family: 'Noto Serif Display', Georgia, serif;
// Inside a single-quoted JS string, ' needs to be \' !
console.log("Look for single quotes inside line 117 CSS:");
const badQuotes = line117.indexOf("'Noto Serif Display'");
console.log("badQuotes index:", badQuotes);

let fixedLine = line117;
// Replace unescaped 'Noto Serif Display' with \'Noto Serif Display\'
fixedLine = fixedLine.split("'Noto Serif Display'").join("\\'Noto Serif Display\\'");
// Replace unescaped 'Raleway' with \'Raleway\'
fixedLine = fixedLine.split("'Raleway'").join("\\'Raleway\\'");

lines[116] = fixedLine;
fs.writeFileSync("./src/content/dra-pages.ts", lines.join("\n"), "utf8");
console.log("Quotes escaped cleanly!");
