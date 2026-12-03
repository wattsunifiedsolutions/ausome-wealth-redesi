import fs from "node:fs";

const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");

// Fresh checkpoint
fs.writeFileSync(FILE + ".checkpoint-tax-hero-mobile.bak", src);

// Unique anchor: the 380px breakpoint closing in the tax-services entry
const ANCHOR = "tp-process .tp-steps{grid-template-columns:1fr!important}}</style></main>";
const idx = src.indexOf(ANCHOR);
if (idx === -1) {
  console.error("Anchor not found — aborting");
  process.exit(1);
}

// Verify uniqueness
if (src.indexOf(ANCHOR, idx + 1) !== -1) {
  console.error("Anchor not unique — aborting");
  process.exit(1);
}

// Build the mobile hero override CSS — matches Home's mobile hero pattern:
// portrait/image flows first, then hero-text below it (static, not absolute)
const HERO_CSS = [
  "@media(max-width:600px){",
  ".hero-tax{position:relative;display:block;background:var(--ivory);overflow:visible}",
  ".hero-tax .tax-office-scene{display:block;order:-1}",
  ".hero-tax .tax-office-scene img.hero-img{display:block;width:100%;height:auto;min-height:190px;max-height:250px;object-fit:cover;object-position:center 18%}",
  ".hero-tax .hero-text{position:static!important;width:auto;max-width:none;display:block;background:none;padding:20px 20px 24px}",
  ".hero-tax .hero-text .wrap{max-width:none;margin:0}",
  ".hero-tax .hero-text h1{font-size:32px;max-width:none;margin:10px 0}",
  ".hero-tax .hero-text p{font-size:16px;max-width:none}",
  ".hero-tax .hero-text .kicker{margin-bottom:8px}",
  "}",
].join("");

const REPLACEMENT = "tp-process .tp-steps{grid-template-columns:1fr!important}}</style><style>" + HERO_CSS + "</style></main>";

const out = src.slice(0, idx) + REPLACEMENT + src.slice(idx + ANCHOR.length);
fs.writeFileSync(FILE, out);
console.log("Tax hero mobile override inserted. Delta:", out.length - src.length, "chars.");