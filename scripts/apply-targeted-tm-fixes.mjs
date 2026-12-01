import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const tmStart = content.indexOf('"tax-mentorship": {');
const nextKey = content.indexOf('"interior-review": {', tmStart);
if (tmStart === -1 || nextKey === -1) {
  console.error("tax-mentorship bounds not found!");
  process.exit(1);
}

let tmPart = content.slice(tmStart, nextKey);

// 1. Hero image replacement
const newHeroImg = "https://vibe.filesafe.space/1795100135767119492/attachments/078bc5ca-6eac-4342-9fd4-ca9ec8b734ad.webp";
const oldHeroImg = "https://vibe.filesafe.space/1795100135767119492/assets/8acfeba4-f966-4d34-a90c-d04655ef4d85.png";

if (!tmPart.includes(oldHeroImg)) {
  console.error("Could not find oldHeroImg in tmPart!");
  process.exit(1);
}

const oldHeroWrap = `<div class="tm-hero-image-wrap">\\n            <img src="${oldHeroImg}" alt="DRA Tax Mentorship coaching and executive guidance session" class="tm-hero-img">\\n          </div>`;
const newHeroWrap = `<div class="tm-hero-image-wrap">\\n            <img src="${newHeroImg}" alt="Deneshia Renee — Founder &amp; CEO" class="tm-hero-img">\\n            <div class="tm-hero-nameplate">Deneshia Renee &bull; Founder &amp; CEO</div>\\n          </div>`;

tmPart = tmPart.replace(oldHeroWrap, newHeroWrap);

// In hero text: add the eyebrow if missing
if (!tmPart.includes("FOR FUTURE TAX PROFESSIONALS")) {
  tmPart = tmPart.replace(
    `<h1 class="tm-hero-title">Tax Mentorship<br>Program</h1>`,
    `<p class="tm-hero-eyebrow">FOR FUTURE TAX PROFESSIONALS &amp; SERVICE BUREAUS</p>\\n            <h1 class="tm-hero-title">Tax Mentorship<br>Program</h1>`
  );
}

// 2. In Includes Section:
// Replace notebook photo with Tax Business Boot Camp graphic:
const oldNotebookImg = "https://vibe.filesafe.space/1795100135767119492/assets/bcc803f3-a678-4ed0-9c46-c7a3f6e328f3.png";
const newBootcampImg = "https://vibe.filesafe.space/1795100135767119492/attachments/123c0181-e859-4091-aad8-8e192fe6c46d.png";

if (!tmPart.includes(oldNotebookImg)) {
  console.error("Could not find oldNotebookImg in tmPart!");
  process.exit(1);
}

const oldVisual = `<div class="tm-includes-visual">\\n            <img src="${oldNotebookImg}" alt="DRA Tax & Financial Solutions luxury notebook and pen">\\n          </div>`;
const newVisual = `<div class="tm-includes-visual">\\n            <img src="${newBootcampImg}" alt="Tax Business Boot Camp — Online webinar for beginners" class="tm-bootcamp-graphic">\\n          </div>`;

tmPart = tmPart.replace(oldVisual, newVisual);

// Add the 2-column checklist right below the 4 program inclusions:
// "Step-by-Step: What You\'ll Master"
const checklistHtml = `\\n            <div class="tm-master-wrap">\\n              <h3 class="tm-master-title">Step-by-Step: What You\\\'ll Master</h3>\\n              <div class="tm-master-grid">\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Choosing your business name &amp; logo</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Registering E-Services &amp; EFIN</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Applying for EIN &amp; PTIN</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>State LLC registration &amp; bank account</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>IRS due diligence &amp; tax security compliance</span>\\n                </div>\\n                <div class="tm-master-item">\\n                  <svg class="tm-check-svg" viewBox="0 0 24 24" fill="none" stroke="#B89657" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>\\n                  <span>Online/offline client marketing</span>\\n                </div>\\n              </div>\\n            </div>`;

const oldFeaturesGridEnd = `</div>\\n          </div>\\n        </div>\\n      </div>\\n    </section>`;
if (!tmPart.includes(oldFeaturesGridEnd)) {
  console.error("Could not find oldFeaturesGridEnd in tmPart!");
  process.exit(1);
}
tmPart = tmPart.replace(oldFeaturesGridEnd, `</div>${checklistHtml}\\n          </div>\\n        </div>\\n      </div>\\n    </section>`);

// CSS additions for hero image, nameplate, bootcamp graphic, master list and check svg:
const additionalCss = `\\n.tm-hero-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #B89657; margin: 0 0 10px; }\\n.tm-hero-image-wrap { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 16px 40px rgba(0, 27, 61, 0.14); border: 2px solid rgba(214, 183, 131, 0.4); background: #FAF8F5; }\\n.tm-hero-img { display: block; width: 100%; height: auto; max-height: 520px; object-fit: contain; object-position: center top; margin: 0 auto; }\\n.tm-hero-nameplate { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); background: rgba(184, 150, 87, 0.92); backdrop-filter: blur(4px); color: #FFFFFF; font-size: 12.5px; font-weight: 700; letter-spacing: 0.5px; padding: 6px 18px; border-radius: 999px; white-space: nowrap; box-shadow: 0 4px 12px rgba(0, 27, 61, 0.2); }\\n.tm-bootcamp-graphic { display: block; width: 100%; height: auto; border-radius: 12px; object-fit: contain; }\\n.tm-master-wrap { margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(214, 183, 131, 0.35); }\\n.tm-master-title { font-family: 'Noto Serif Display', Georgia, serif; font-size: 22px; font-weight: 700; color: #001B3D; margin: 0 0 16px; }\\n.tm-master-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px 20px; }\\n.tm-master-item { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; color: #001B3D; line-height: 1.4; }\\n.tm-check-svg { width: 18px !important; height: 18px !important; min-width: 18px !important; min-height: 18px !important; max-width: 18px !important; max-height: 18px !important; flex-shrink: 0 !important; }\\n@media (max-width: 768px) { .tm-master-grid { grid-template-columns: 1fr; } }\\n`;

// Insert additionalCss right before the closing </style> of tax-mentorship:
const styleEndIdx = tmPart.indexOf("</style>");
tmPart = tmPart.slice(0, styleEndIdx) + additionalCss + tmPart.slice(styleEndIdx);

content = content.slice(0, tmStart) + tmPart + content.slice(nextKey);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Successfully updated tax-mentorship in dra-pages.ts!");
