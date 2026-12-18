import fs from "node:fs";
const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const svcCss =
  ".dso-proof-card:not(.dso-proof-bar) .dso-proof-media{height:260px;max-height:none;overflow:visible}" +
  ".dso-proof-card:not(.dso-proof-bar) .dso-proof-media>img{width:auto;height:auto;max-width:min(470px,100%);max-height:260px;object-fit:contain;margin-inline:auto;display:block}" +
  ".dso-proof-card:not(.dso-proof-bar) .dso-proof-media>img.dso-proof-img-sm{max-width:min(270px,100%)}" +
  "@media(max-width:830px){.dso-proof-card:not(.dso-proof-bar) .dso-proof-media{height:auto;max-height:none}}";

const crCss =
  ".dcf-proof figure:not(.dcf-proof-bar) img{width:auto;height:auto;max-width:min(470px,100%);max-height:260px;object-fit:contain;margin-inline:auto;display:block}" +
  ".dcf-proof figure:not(.dcf-proof-bar) img.dcf-proof-img-sm{max-width:min(270px,100%)}";

const m1 =
  '</style><a class="skip-link" href="#main">Skip to content</a><main id="main" class="dra-service-overview">';
const m2 =
  '</style><a class="skip-link" href="#main">Skip to content</a><main id="main" class="dra-credit-funnel">';

const c1 = s.split(m1).length - 1;
const c2 = s.split(m2).length - 1;
if (c1 !== 1 || c2 !== 1) throw new Error("marker counts svc=" + c1 + " cr=" + c2);

s = s.replace(m1, svcCss + m1);
s = s.replace(m2, crCss + m2);
fs.writeFileSync(p, s);
console.log("ok", s.length);
