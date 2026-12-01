import fs from "fs";

let content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

// Find the about entry's html string
const aboutKey = `about: {`;
const aboutStart = content.indexOf(aboutKey);
if (aboutStart === -1) {
  console.error("Could not find about entry");
  process.exit(1);
}

// Find the html: ' string within the about entry
const htmlMarker = `html: '`;
const htmlStart = content.indexOf(htmlMarker, aboutStart);
if (htmlStart === -1) {
  console.error("Could not find html string in about entry");
  process.exit(1);
}

const htmlValueStart = htmlStart + htmlMarker.length;
// Find the closing ' that ends the html string — it's followed by ',\n    css:'
const cssMarker = `',\n    css: `;
const htmlEnd = content.indexOf(cssMarker, htmlValueStart);
if (htmlEnd === -1) {
  console.error("Could not find end of about html string");
  process.exit(1);
}

let htmlVal = content.slice(htmlValueStart, htmlEnd);

// 1. Remove the duplicate header: <header class="dra-header">...</header>
// The header in the about html starts with \n<header class="dra-header"> and ends with </header>\n
const headerStart = htmlVal.indexOf(`<header class="dra-header">`);
const headerEnd = htmlVal.indexOf(`</header>`, headerStart);
if (headerStart !== -1 && headerEnd !== -1) {
  // Remove from <header to </header> inclusive
  const afterHeader = htmlVal.indexOf(`>`, headerEnd) + 1;
  htmlVal = htmlVal.slice(0, headerStart) + htmlVal.slice(afterHeader);
  console.log("Removed duplicate header from about page");
} else {
  console.log("No duplicate header found (already removed?)");
}

// 2. Update CSS variables and section styles to match Home page visual system
// Replace the root variables in the <style> block
htmlVal = htmlVal.replace(
  /:root\{--navy:#00183d;--gold:#d6c08f;--ivory:#f5f0e8;--white:#ffffff;--ink:#00183d;--muted:#00183d;--line:#d6c08f\}/,
  `:root{--navy:#0B192C;--gold:#B8924A;--ivory:#FBF9F5;--white:#ffffff;--ink:#0B192C;--muted:#0B192C;--line:#D6C08F}`
);

// Update band-ivory background to warm ivory
htmlVal = htmlVal.replace(
  /\.band-ivory\{background:var\(--ivory\)\}/,
  `.band-ivory{background:#FBF9F5}`
);

// Update band-white to warm off-white
htmlVal = htmlVal.replace(
  /\.band-white\{background:var\(--white\)\}/,
  `.band-white{background:#FBF9F5}`
);

// Style the hero with navy background and gold accents
htmlVal = htmlVal.replace(
  /\.about-hero\{display:grid;grid-template-columns:1\.05fr \.95fr;background:var\(--white\);overflow:hidden\}/,
  `.about-hero{display:grid;grid-template-columns:1.05fr .95fr;background:#0B192C;overflow:hidden}`
);
htmlVal = htmlVal.replace(
  /\.about-hero-copy\{padding:72px 56px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start\}/,
  `.about-hero-copy{padding:72px 56px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}`
);
// Make hero copy text white/ivory on navy
htmlVal = htmlVal.replace(
  /\.about-hero-copy h1\{font-size:54px;margin:12px 0\}/,
  `.about-hero-copy h1{font-size:54px;margin:12px 0;color:#FBF9F5}`
);
htmlVal = htmlVal.replace(
  /\.about-hero-copy p\{max-width:520px;font-size:18px\}/,
  `.about-hero-copy p{max-width:520px;font-size:18px;color:#E8E0D5}`
);

// Style the kicker in hero to be gold
htmlVal = htmlVal.replace(
  /\.kicker\{color:var\(--gold\);letter-spacing:3px;font-size:13px;font-weight:700;text-transform:uppercase\}/,
  `.kicker{color:#B8924A;letter-spacing:3px;font-size:13px;font-weight:700;text-transform:uppercase}`
);

// Style the about-hero-media img with rounded corners
htmlVal = htmlVal.replace(
  /\.about-hero-media img\{display:block;width:100%;height:100%;object-fit:cover;object-position:center 18%\}/,
  `.about-hero-media img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 18%;border-radius:0}`
);

// Make the hero btn gold on navy
htmlVal = htmlVal.replace(
  /\.btn\{display:inline-block;background:var\(--gold\);color:var\(--navy\);text-decoration:none;padding:14px 28px;border-radius:999px;font-weight:700;margin:4px 8px 4px 0\}/,
  `.btn{display:inline-block;background:#B8924A;color:#FBF9F5;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:700;margin:4px 8px 4px 0;border:1px solid #B8924A}`
);
htmlVal = htmlVal.replace(
  /\.btn:hover\{background:var\(--navy\);color:#ffffff\}/,
  `.btn:hover{background:transparent;color:#B8924A;border-color:#B8924A}`
);

// Style the split section (OUR APPROACH) - vertically center, warm ivory bg
htmlVal = htmlVal.replace(
  /\.split\{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;max-width:1080px;margin:0 auto\}/,
  `.split{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;max-width:1080px;margin:0 auto}`
);
htmlVal = htmlVal.replace(
  /\.split img\{width:100%;height:auto;border-radius:12px;display:block\}/,
  `.split img{width:100%;height:auto;border-radius:12px;display:block;box-shadow:0 8px 24px rgba(11,25,44,.12)}`
);

// Style the eyebrow to match gold underline
htmlVal = htmlVal.replace(
  /\.eyebrow\{color:var\(--navy\);border-bottom:3px solid var\(--gold\);display:inline-block;padding-bottom:6px;letter-spacing:3px;font-size:13px;font-weight:700;text-transform:uppercase\}/,
  `.eyebrow{color:#B8924A;border-bottom:3px solid #D6C08F;display:inline-block;padding-bottom:6px;letter-spacing:3px;font-size:13px;font-weight:700;text-transform:uppercase}`
);

// Style the final-cta to be navy
htmlVal = htmlVal.replace(
  /\.final-cta\{background:var\(--ivory\);color:var\(--navy\);text-align:center;padding:36px 20px;border-top:3px solid var\(--gold\)\}/,
  `.final-cta{background:#0B192C;color:#FBF9F5;text-align:center;padding:48px 20px;border-top:3px solid #B8924A}`
);
htmlVal = htmlVal.replace(
  /\.final-cta h2\{color:var\(--navy\);font-size:32px\}/,
  `.final-cta h2{color:#FBF9F5;font-size:32px}`
);
htmlVal = htmlVal.replace(
  /\.final-cta p\{color:var\(--navy\);max-width:640px;margin:0 auto 20px\}/,
  `.final-cta p{color:#E8E0D5;max-width:640px;margin:0 auto 20px}`
);

// Make final-cta btn gold
htmlVal = htmlVal.replace(
  /\.final-cta \.btn/g,
  `.final-cta .dra-final-btn`
);
// Add the final-cta btn style at end of style block
htmlVal = htmlVal.replace(
  `</style>`,
  `.final-cta .dra-final-btn{display:inline-block;background:#B8924A;color:#FBF9F5;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:700;border:1px solid #B8924A}.final-cta .dra-final-btn:hover{background:transparent;color:#B8924A}\n</style>`
);

// Style the cards to be crisp white rounded with subtle borders
htmlVal = htmlVal.replace(
  /\.card\{background:#fff;border:1px solid var\(--line\);border-radius:12px;padding:28px;box-shadow:0 2px 8px rgba\(0,24,61,\.08\)\}/,
  `.card{background:#ffffff;border:1px solid #E8DFD0;border-radius:12px;padding:28px;box-shadow:0 2px 8px rgba(11,25,44,.06);transition:transform .32s ease,border-color .28s ease,box-shadow .28s ease}`
);

// Add hover effect for cards
htmlVal = htmlVal.replace(
  `</style>`,
  `.card:hover{transform:translateY(-4px);border-color:#D6C08F;box-shadow:0 12px 28px rgba(11,25,44,.10)}\n</style>`
);

// Style link-cta
htmlVal = htmlVal.replace(
  /\.link-cta\{color:var\(--navy\);font-weight:700;text-decoration:none;border-bottom:2px solid var\(--gold\)\}/,
  `.link-cta{color:#0B192C;font-weight:700;text-decoration:none;border-bottom:2px solid #B8924A;padding-bottom:2px}`
);

// Reassemble
content = content.slice(0, htmlValueStart) + htmlVal + content.slice(htmlEnd);

fs.writeFileSync("./src/content/dra-pages.ts", content, "utf8");
console.log("Done! About page updated.");