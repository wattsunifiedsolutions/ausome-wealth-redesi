import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

// 1) Remove the value-strip override CSS block from the index inline <style>
const overrideBlock =
"/* Homepage value strip: shorten ~25% (tighter padding, smaller icons and type). */\n" +
".value-strip.value-strip{padding-top:16px!important;padding-bottom:16px!important}\n" +
".value-strip .value-strip-grid{gap:24px}\n" +
".value-strip .value-item{gap:14px}\n" +
".value-strip .value-icon{width:26px!important;height:26px!important;flex:0 0 26px!important}\n" +
".value-strip .value-icon svg{width:26px!important;height:26px!important}\n" +
".value-strip .value-copy h2{font-size:20px!important;line-height:1.25!important;margin:0 0 6px!important}\n" +
".value-strip .value-copy .value-rule{margin:0 0 6px!important}\n" +
".value-strip .value-copy p{font-size:14px!important;line-height:1.45!important;margin:0!important}\n";
if (s.includes(overrideBlock)) {
  s = s.replace(overrideBlock, "");
  console.log("removed override CSS block");
} else {
  console.log("WARN: override CSS block not found");
}

const mobileOverride = "@media (max-width:820px){.value-strip.value-strip{padding-top:14px!important;padding-bottom:14px!important}}";
if (s.includes(mobileOverride)) {
  s = s.replace(mobileOverride + "\n", "");
  s = s.replace(mobileOverride, "");
  console.log("removed mobile override line");
}

// 2) Replace the value-strip section markup with the approved emoji version
const oldSectionStart = '<section class="value-strip" aria-label="How DRA supports your financial goals">';
const oldSectionEnd = '</section>';
const startIdx = s.indexOf(oldSectionStart);
if (startIdx === -1) { console.error("value-strip section start not found"); process.exit(1); }
const endIdx = s.indexOf(oldSectionEnd, startIdx);
if (endIdx === -1) { console.error("value-strip section end not found"); process.exit(1); }
const oldSection = s.slice(startIdx, endIdx + oldSectionEnd.length);

const newSection =
'<section class="value-strip" aria-label="How DRA supports your financial goals">' +
'<div class="shell value-strip-grid">' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCC8</span><h2><span class="value-label-full">Build Financial Stability</span><span class="value-label-short">Stability</span></h2></div>' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCD6</span><h2><span class="value-label-full">Grow Your Knowledge</span><span class="value-label-short">Knowledge</span></h2></div>' +
'<div class="value-item"><span class="value-icon" aria-hidden="true">\uD83D\uDCC5</span><h2><span class="value-label-full">Plan for What\u2019s Next</span><span class="value-label-short">Planning</span></h2></div>' +
'</div></section>';

s = s.replace(oldSection, newSection);
console.log("replaced value-strip section markup");

writeFileSync(path, s);
console.log("written");
