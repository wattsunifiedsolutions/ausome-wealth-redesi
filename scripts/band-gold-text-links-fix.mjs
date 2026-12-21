import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

const sel = "#main .dra-tools-band #resources.programs article a.dt-product-button";

const bad = [
  "/* ===== View Product controls: gold highlighted underlined text, cloned from the 'Join the VIP Waitlist' link (.service-cta) ===== */",
  sel + "{",
  "font-family:Raleway,Arial,sans-serif!important;",
  "font-size:13px!important;font-weight:700!important;letter-spacing:.26px!important;line-height:1.6!important;",
  "color:#A67C2E!important;-webkit-text-fill-color:#A67C2E!important;text-shadow:none!important;",
  "text-transform:none!important;text-align:left!important;",
  "text-decoration-line:underline!important;text-decoration-style:solid!important;",
  "text-decoration-color:#AA9369!important;text-decoration-thickness:2px!important;text-underline-offset:4px!important;",
  "background:none!important;background-image:none!important;background-color:transparent!important;",
  "border:0!important;border-radius:0!important;box-shadow:none!important;outline:0!important;",
  "padding:0!important;min-height:0!important;height:auto!important;width:auto!important;",
  "display:inline-block!important;align-self:flex-start!important;",
  "margin:auto 0 0!important;filter:none!important;transform:none!important;",
  "transition:color .2s ease,text-decoration-color .2s ease!important}",
  sel + ":hover{",
  "color:#8A5A24!important;-webkit-text-fill-color:#8A5A24!important;",
  "text-decoration-color:#A67C2E!important;",
  "background:none!important;background-image:none!important;border:0!important;box-shadow:none!important;",
  "filter:none!important;transform:none!important}",
  sel + ":focus-visible{outline:2px solid #A67C2E!important;outline-offset:3px!important;border-radius:2px!important}",
  "@media(max-width:700px){" + sel + "{",
  "display:block!important;width:auto!important;min-height:44px!important;",
  "padding:12px 0!important;font-size:13px!important;margin:auto 0 0!important}}",
].join("");

const good = [
  "/* ===== View Product controls: gold highlighted underlined text, cloned from the Join the VIP Waitlist link (.service-cta) ===== */",
  sel + "{",
  "font-family:Raleway,Arial,sans-serif!important;",
  "font-size:13px!important;font-weight:700!important;letter-spacing:.26px!important;line-height:1.6!important;",
  "color:#A67C2E!important;-webkit-text-fill-color:#A67C2E!important;text-shadow:none!important;",
  "text-transform:none!important;text-align:left!important;",
  "text-decoration-line:underline!important;text-decoration-style:solid!important;",
  "text-decoration-color:#AA9369!important;text-decoration-thickness:2px!important;text-underline-offset:4px!important;",
  "background:none!important;background-image:none!important;background-color:transparent!important;",
  "border:0!important;border-radius:0!important;box-shadow:none!important;outline:0!important;",
  "padding:0!important;min-height:0!important;height:auto!important;width:auto!important;",
  "display:inline-block!important;align-self:flex-start!important;",
  "margin:auto 0 0!important;filter:none!important;transform:none!important;",
  "transition:color .2s ease,text-decoration-color .2s ease!important}",
  sel + ":hover{",
  "color:#8A5A24!important;-webkit-text-fill-color:#8A5A24!important;",
  "text-decoration-color:#A67C2E!important;",
  "background:none!important;background-image:none!important;border:0!important;box-shadow:none!important;",
  "filter:none!important;transform:none!important}",
  sel + ":focus-visible{outline:2px solid #A67C2E!important;outline-offset:3px!important;border-radius:2px!important}",
  "@media(max-width:700px){" + sel + "{",
  "display:block!important;width:auto!important;min-height:44px!important;",
  "padding:12px 0!important;font-size:13px!important;margin:auto 0 0!important}}",
].join("");

if (!s.includes(bad)) throw new Error("inserted block not found");
s = s.replace(bad, good);
fs.writeFileSync(file, s);
console.log("repaired block, bytes:", good.length);
