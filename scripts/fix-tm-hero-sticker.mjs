import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const tmStart = content.indexOf('"tax-mentorship": {');
const nextKey = content.indexOf('"interior-review": {', tmStart);
if (tmStart === -1 || nextKey === -1) {
  console.error("tax-mentorship bounds not found!");
  process.exit(1);
}

let tmPart = content.slice(tmStart, nextKey);

// 1. Remove the tm-master-wrap block that is stuck INSIDE the hero image wrap.
// It was wrongly injected into the hero image div. Remove it from there.
const stickerBlock = `<div class="tm-master-wrap">\\n              <h3 class="tm-master-title">Step-by-Step: What You\\\'ll Master</h3>\\n              <div class="tm-master-grid">\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Choosing your business name &amp; logo</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Registering E-Services &amp; EFIN</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Applying for EIN &amp; PTIN</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>State LLC registration &amp; bank account</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>IRS due diligence &amp; tax security compliance</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Online/offline client marketing</span>\\n                </div>\\n              </div>\\n            </div>`;

if (tmPart.includes(stickerBlock)) {
  tmPart = tmPart.replace(stickerBlock, "");
  console.log("Removed sticker block from hero image wrap.");
} else {
  console.log("Sticker block not found in expected form — checking for partial...");
  // Try a partial match approach
  const idx = tmPart.indexOf("<div class=\"tm-master-wrap\">");
  if (idx !== -1) {
    // Find the end of the tm-master-wrap div - it's </div></div></div> pattern
    const endMarker = "</div>\\n            </div>\\n          </div>";
    // Find from the master-wrap start
    const startIdx = idx;
    // The block ends with </div></div> after the grid close
    let depth = 0;
    let i = startIdx;
    let endIdx = -1;
    while (i < tmPart.length) {
      if (tmPart.substring(i, i + 5) === "<div>") { depth++; i += 5; }
      else if (tmPart.substring(i, i + 6) === "</div>") {
        if (depth > 0) depth--;
        if (depth === 0) { endIdx = i + 6; break; }
        i += 6;
      }
      else if (tmPart.substring(i, i + 17) === '<div class="tm-master-wrap">') {
        depth++; i += 17;
      }
      else { i++; }
    }
    if (endIdx !== -1) {
      tmPart = tmPart.substring(0, startIdx) + tmPart.substring(endIdx);
      console.log("Removed sticker block via depth scan.");
    }
  }
}

// Now close the hero image wrap properly after the nameplate
// The hero image wrap should end after the nameplate div
const heroWrapEnd = `<div class="tm-hero-nameplate">Deneshia Renee &bull; Founder &amp; CEO</div>\\n          </div>`;
if (tmPart.includes(heroWrapEnd)) {
  // Good, already closes properly
  console.log("Hero image wrap closes after nameplate — OK.");
}

// 2. Add the master checklist INTO the tm-includes-content section,
// right after the features grid closes but before the includes section closes.
// Find the end of the features grid in the includes section.
const featuresGridClose = `</div>\\n          </div>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section class="tm-path-section">`;

if (featuresGridClose.includes("tm-path-section")) {
  // The features grid ends before tm-path-section
  // We want to inject the master wrap right before </div></div> that closes
  // the features grid + includes-content
  const oldEnd = `</div>\\n          </div>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section class="tm-path-section">`;
  
  const newChecklist = `<div class="tm-master-wrap">\\n              <h3 class="tm-master-title">Step-by-Step: What You\\\'ll Master</h3>\\n              <div class="tm-master-grid">\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Choosing your business name &amp; logo</span></div>\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Registering E-Services &amp; EFIN</span></div>\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Applying for EIN &amp; PTIN</span></div>\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>State LLC registration &amp; bank account</span></div>\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>IRS due diligence &amp; tax security compliance</span></div>\\n                <div class="tm-master-item"><svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Online/offline client marketing</span></div>\\n              </div>\\n            </div>`;
  
  const newEnd = `</div>\\n            ${newChecklist}\\n          </div>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section class="tm-path-section">`;
  
  if (tmPart.includes(oldEnd)) {
    tmPart = tmPart.replace(oldEnd, newEnd);
    console.log("Added master checklist into Inside the Mentorship section.");
  } else {
    console.log("Could not find features grid close pattern — skipping.");
  }
} else {
  console.log("featuresGridClose pattern not found — skipping injection.");
}

content = content.slice(0, tmStart) + tmPart + content.slice(nextKey);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Done!");