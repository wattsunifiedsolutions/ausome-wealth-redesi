import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

// The about entry's html string spans multiple real lines now (lines 5-7).
// We need to find the html: ' ... ', portion and collapse real newlines back to \n escapes.

const aboutKey = `about: {`;
const aboutStart = content.indexOf(aboutKey);
const htmlMarker = `html: '`;
const htmlStart = content.indexOf(htmlMarker, aboutStart);
const htmlValueStart = htmlStart + htmlMarker.length;

// Find the closing: the ',\n    css: ' that ends the about html
const cssMarker = `',\n    css: `;
const htmlEnd = content.indexOf(cssMarker, htmlValueStart);

if (htmlEnd === -1) {
  console.error("Could not find about html end marker");
  process.exit(1);
}

let htmlVal = content.slice(htmlValueStart, htmlEnd);

// Convert real newlines to \n escape sequences
htmlVal = htmlVal.replace(/\n/g, "\\n");
htmlVal = htmlVal.replace(/\r/g, "");

content = content.slice(0, htmlValueStart) + htmlVal + content.slice(htmlEnd);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Fixed about html string - collapsed real newlines to escape sequences");