import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/dra-pages.ts";
let s = readFileSync(file, "utf8");

// The credit-resources html value is a single-quoted JS string.
// Inside it, CSS font-family values like 'Cormorant Garamond' were written as
// \\'Cormorant Garamond\\' which in the file is: backslash backslash quote.
// In a single-quoted JS string, \\\\ is an escaped backslash and the following
// ' TERMINATES the string. The correct escape is a single backslash: \'
// Replace every \\\\'+ with \\'  (one backslash) so it's an escaped quote.
// \\\\  -> \\   followed by the quote that's already there becomes \\'
// Actually: in the FILE the bytes are: \ \ '   (0x5C 0x5C 0x27)
// We want:                     \ '         (0x5C 0x27)
// So replace the two-backslash-before-quote with one-backslash-before-quote.

// Pattern: two backslashes then a single quote  -> one backslash then single quote
s = s.split("\\\\'").join("\\'");

// Also handle the case where font-family:'Foo' has a bare quote with NO backslash
// (the 'Cormorant Garamond' second quote). Those show as bare ' after ,Georgia
// We need them escaped too. But carefully - only within font-family CSS.
// The bare ones are: ,'Cormorant  -> ,\\'Cormorant  and  Garamond', -> Garamond\\',
// Let's target the specific pattern: ,'Cormorant  and Garamond',Georgia
s = s.split(",'Cormorant Garamond',Georgia").join(",\\'Cormorant Garamond\\',Georgia");
s = s.split("'Times New Roman'").join("\\'Times New Roman\\'");
s = s.split("'Noto Serif Display'").join("\\'Noto Serif Display\\'");
s = s.split("'Cormorant Garamond'").join("\\'Cormorant Garamond\\'");

writeFileSync(file, s, "utf8");

// Verify: count bare (unescaped) single quotes on line 111
const v = readFileSync(file, "utf8");
const lines = v.split("\n");
const line = lines[110] || "";
let bare = 0;
for (let i = 0; i < line.length; i++) {
  if (line.charCodeAt(i) === 39 && line.charCodeAt(i - 1) !== 92) bare++;
}
console.log("bare single quotes on line 111:", bare);
console.log("has dra-conv-sec:", line.includes("dra-conv-sec"));
console.log("has step-head:", line.includes("step-head"));
console.log("has $77/Mo:", line.includes("$77/Mo"));
console.log("has /credit-repair.html:", line.includes("/credit-repair.html"));
console.log("has full-service-credit-repair.html:", line.includes("full-service-credit-repair.html"));
console.log("has cr-founder:", line.includes("cr-founder"));
console.log("done");