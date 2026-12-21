import fs from "fs";
const FILE = "src/content/dra-pages.ts";
const src = fs.readFileSync(FILE, "utf8");

const anchor = "color:rgba(251,247,238,.72);letter-spacing:.01em}</style></main>";
if (!src.includes(anchor)) {
  console.log("ERR: anchor not found");
  process.exit(1);
}

const add =
  "color:rgba(251,247,238,.72);letter-spacing:.01em}" +
  "/* Prefer Done For You: no gold rule at the section bottom; disclaimer sits flush at the very bottom. */" +
  ".dfy-mock-section{border-bottom:0!important;padding-bottom:16px!important}" +
  ".dra-diy-funnel .dfy-mock-disclaimer{margin:clamp(16px,2.2vw,24px) auto 0!important;padding:0 clamp(16px,4vw,24px) 0!important;font-size:clamp(12px,.9vw,13px)!important;line-height:1.55!important;color:rgba(251,247,238,.62)!important;text-align:center!important;border:0!important;background:none!important;box-shadow:none!important}" +
  "@media(max-width:640px){.dfy-mock-section{padding-bottom:12px!important}}" +
  "</style></main>";

const out = src.replace(anchor, add);
fs.writeFileSync(FILE, out);

const v = fs.readFileSync(FILE, "utf8");
console.log("border-bottom override:", v.includes(".dfy-mock-section{border-bottom:0!important;padding-bottom:16px!important}"));
console.log("disclaimer override:", v.includes("margin:clamp(16px,2.2vw,24px) auto 0!important"));
console.log("mobile rule:", v.includes("@media(max-width:640px){.dfy-mock-section{padding-bottom:12px!important}}"));
console.log("disclaimer text intact:", v.includes("The Guided Credit Repair Program is self-guided."));
