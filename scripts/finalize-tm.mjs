import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

const tmStart = content.indexOf('"tax-mentorship": {');
const nextKey = content.indexOf('"interior-review": {', tmStart);
if (tmStart === -1 || nextKey === -1) {
  console.error("tax-mentorship bounds not found!");
  process.exit(1);
}

let tmPart = content.slice(tmStart, nextKey);

// 1. Add a navy hero button variant CSS (tm-btn-navy) before </style>
const navyBtnCss = `.tm-btn-navy{display:inline-flex;align-items:center;gap:8px;background:#0B192C;color:#FBF9F5;font-weight:700;font-size:14px;letter-spacing:0.5px;padding:14px 28px;border-radius:999px;text-decoration:none;box-shadow:0 4px 16px rgba(11,25,44,0.28);transition:transform 0.25s ease,box-shadow 0.25s ease;border:1px solid rgba(184,150,87,0.4);}.tm-btn-navy:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(11,25,44,0.38);border-color:#B89657;}`;
if (!tmPart.includes(".tm-btn-navy{")) {
  tmPart = tmPart.replace("</style>", navyBtnCss + "</style>");
}

// 2. Change hero CTA button from tm-btn-primary to tm-btn-navy
tmPart = tmPart.replace(
  `<a href="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" class="tm-btn-primary" target="_blank" rel="noopener noreferrer">\n              Enroll in the Tax Mentorship &rarr;\n            </a>`,
  `<a href="https://draw.downrightausomewealth.com/widget/booking/Eo6P4A5bLSnnPldXZ38e" class="tm-btn-navy" target="_blank" rel="noopener noreferrer">\n              Enroll in the Tax Mentorship &rarr;\n            </a>`
);

// 3. Add Sound Familiar checklist strip after the tm-who-section closing
const soundFamiliarCss = `.tm-sound-section{padding:48px 0;background:#FBF9F5;}.tm-sound-inner{max-width:920px;margin:0 auto;padding:0 24px;}.tm-sound-title{font-family:'Noto Serif Display',Georgia,serif;font-size:26px;font-weight:700;color:#0B192C;text-align:center;margin:0 0 24px;}.tm-sound-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px 32px;}.tm-sound-item{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:#0B192C;line-height:1.4;}.tm-sound-check{width:18px;height:18px;min-width:18px;flex-shrink:0;}@media(max-width:768px){.tm-sound-grid{grid-template-columns:1fr;}}`;
if (!tmPart.includes(".tm-sound-section{")) {
  tmPart = tmPart.replace("</style>", soundFamiliarCss + "</style>");
}

const checkSvg = `<svg class="tm-sound-check" viewBox="0 0 24 24" fill="none" stroke="#B8924A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

const soundBlock = `
    <section class="tm-sound-section">
      <div class="tm-sound-inner">
        <h3 class="tm-sound-title">Sound Familiar?</h3>
        <div class="tm-sound-grid">
          <div class="tm-sound-item">${checkSvg}<span>Stuck at 50&ndash;150 clients</span></div>
          <div class="tm-sound-item">${checkSvg}<span>Tired of sharing hard-earned profit</span></div>
          <div class="tm-sound-item">${checkSvg}<span>Want to attract more clients</span></div>
          <div class="tm-sound-item">${checkSvg}<span>Need full-season coaching & structure</span></div>
        </div>
      </div>
    </section>`;

// Insert after the tm-who-section closes (before tm-learn-section).
// The TS string uses \\n escaped newlines.
const whoEnd = `</section>\\n\\n    <section class=\"tm-learn-section\">`;
if (tmPart.includes(whoEnd)) {
  tmPart = tmPart.replace(whoEnd, `</section>${soundBlock.replace(/\n/g, "\\n")}\\n\\n    <section class=\"tm-learn-section\">`);
  console.log("Added Sound Familiar strip.");
} else {
  console.log("Could not find insertion point!");
}

// 4. Ensure the blueprint section uses deep navy #0B192C (check CSS)
// The tm-blueprint-section CSS already exists; ensure background is navy.
if (!tmPart.includes(".tm-blueprint-section{background:#0B192C")) {
  tmPart = tmPart.replace(
    /\.tm-blueprint-section\{[^}]*\}/,
    `.tm-blueprint-section{background:#0B192C;color:#FBF9F5;padding:80px 0;}`
  );
}

// 5. Ensure closing CTA section is navy
if (!tmPart.includes(".tm-cta-section{background:#0B192C")) {
  tmPart = tmPart.replace(
    /\.tm-cta-section\{[^}]*\}/,
    `.tm-cta-section{background:#0B192C;color:#FBF9F5;padding:72px 0;text-align:center;}`
  );
}

content = content.slice(0, tmStart) + tmPart + content.slice(nextKey);
fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Done!");
