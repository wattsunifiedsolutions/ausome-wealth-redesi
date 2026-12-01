import fs from "fs";

const content = fs.readFileSync("./src/content/dra-pages.ts", "utf8");

// The prompt specifies:
// On /tax-mentorship.html ONLY, make ONLY these two targeted fixes without touching the Tax Business Boot Camp graphic or any other section:
// 1. In the top hero section ("Tax Mentorship Program"), replace the right-hand coaching photo with the attached portrait of Deneshia in mustard-gold trousers, framed cleanly with rounded corners and subtle shadow so her full pose is visible without cropping.
// 2. In the "Step-by-Step: What You'll Master" checklist section, constrain the checkmark SVG icons to a small inline size (width: 18px; height: 18px; flex-shrink: 0;) so they align neatly beside each bullet item instead of rendering full-width.
// 3. Do NOT change any other text, images, or sections.

// Image URL from prompt:
// https://vibe.filesafe.space/1795100135767119492/attachments/e3d51dd8-89c7-4404-9f6c-d9dda3134b30.png

console.log("File loaded. Let's inspect tax-mentorship...");

const tmStart = content.indexOf('"tax-mentorship": {') !== -1 ? content.indexOf('"tax-mentorship": {') : content.indexOf('tax-mentorship: {');
const nextKey = content.indexOf('"interior-review": {', tmStart) !== -1 ? content.indexOf('"interior-review": {', tmStart) : content.indexOf('interior-review: {', tmStart);

console.log("tax-mentorship found at:", tmStart, "to", nextKey);

let tmPart = content.slice(tmStart, nextKey);

// 1. Replace the hero photo
const newHeroPhoto = "https://vibe.filesafe.space/1795100135767119492/attachments/e3d51dd8-89c7-4404-9f6c-d9dda3134b30.png";

// Find current hero image in tmPart:
const heroImgRegex = /<img[^>]+class=[\"\']tm-hero-img[\"\'][^>]*>/;
const heroImgMatch = tmPart.match(heroImgRegex);
console.log("Hero img match:", heroImgMatch ? heroImgMatch[0] : "none");

if (heroImgMatch) {
  const updatedHeroImg = `<img src="${newHeroPhoto}" alt="Deneshia Renee — Founder & Tax Mentor" class="tm-hero-img">`;
  tmPart = tmPart.replace(heroImgMatch[0], updatedHeroImg);
  console.log("Hero image tag replaced.");
} else {
  console.log("Could not find tm-hero-img tag, looking for 8acfeba4...");
  if (tmPart.includes("8acfeba4-f966-4d34-a90c-d04655ef4d85.png")) {
    tmPart = tmPart.replace("https://vibe.filesafe.space/1795100135767119492/assets/8acfeba4-f966-4d34-a90c-d04655ef4d85.png", newHeroPhoto);
    console.log("Hero photo URL replaced directly.");
  }
}

// Ensure the hero image styling frames her cleanly so her full pose is visible without cropping:
// Replace .tm-hero-img and .tm-hero-image-wrap in tmPart's style block:
tmPart = tmPart.replace(
  /\.tm-hero-img\s*\{[\s\S]*?\}/,
  `.tm-hero-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 540px;
  object-fit: contain;
  object-position: center;
  margin: 0 auto;
  border-radius: 16px;
}`
);

// 2. Checklist section:
// If "Step-by-Step: What You'll Master" is present or if we need to ensure the section is structured properly:
console.log("Does tmPart have What You'll Master?", tmPart.includes("What You") && tmPart.includes("Master"));

// Check if tm-master-grid exists in tmPart:
if (tmPart.includes("tm-master-grid")) {
  console.log("tm-master-grid exists. Adding/updating inline style on svgs and adding CSS rules.");
} else {
  console.log("tm-master-grid not found in tmPart. Let's see if scripts/apply-tm-middle.py had it.");
  // Let's check apply-tm-middle.py
}

fs.writeFileSync("./scripts/tm_inspect.json", JSON.stringify({
  hasMaster: tmPart.includes("Master"),
  hasBootcamp: tmPart.includes("Tax Business Boot Camp"),
  heroReplaced: tmPart.includes(newHeroPhoto)
}, null, 2));
