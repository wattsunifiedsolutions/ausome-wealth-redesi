import { readFileSync, writeFileSync } from "fs";
const path = "src/content/dra-pages.ts";
let s = readFileSync(path, "utf8");

const oldVideo = '<div class="diy-video"><video controls preload="metadata" poster="/assets/video-poster.jpg"><source src="/assets/6740c0fef719f93754df791c.mp4" type="video/mp4">Your browser does not support the video element.</video></div>';
if (!s.includes(oldVideo)) { console.error("video block not found"); process.exit(1); }
s = s.replace(oldVideo, "");
console.log("video block removed");

// The diy-intro-grid now has only one child (the text column).
// Change it from a 2-col grid to a single compact column so the text reflows
// full-width with no empty media column.
const oldGridCss = ".diy-page .diy-intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center}";
const newGridCss = ".diy-page .diy-intro-grid{max-width:760px;margin:0 auto}";
if (!s.includes(oldGridCss)) { console.error("grid css not found"); process.exit(1); }
s = s.replace(oldGridCss, newGridCss);
console.log("grid css reflowed");

// Remove the responsive 1-col override for intro-grid (no longer a 2-col grid)
const oldResp = ".diy-page .diy-intro-grid,.diy-page .diy-program,.diy-page .diy-score{grid-template-columns:1fr}";
const newResp = ".diy-page .diy-program,.diy-page .diy-score{grid-template-columns:1fr}";
if (!s.includes(oldResp)) { console.error("responsive override not found"); process.exit(1); }
s = s.replace(oldResp, newResp);
console.log("responsive override updated");

// Remove the now-unused .diy-video CSS rules
const oldVideoCss = ".diy-page .diy-video{width:100%;aspect-ratio:16/9;background:var(--navy)}\n.diy-page .diy-video video{display:block;width:100%;height:100%;object-fit:contain}";
if (s.includes(oldVideoCss)) { s = s.replace(oldVideoCss, ""); console.log("diy-video css removed"); }
else { console.log("diy-video css not found (already clean)"); }

writeFileSync(path, s);
console.log("written");
