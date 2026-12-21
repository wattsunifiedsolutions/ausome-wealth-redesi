import fs from "fs";

const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

const anchor = "guaranteed.</p></div></section></main>";
const hits = s.split(anchor).length - 1;
if (hits !== 1) throw new Error("anchor count " + hits);

const css = [
  "/* Prefer Done For You: full-bleed navy section, no centered card frame. */",
  ".dfy-mock-section{background:radial-gradient(ellipse at 50% 20%,#0f2c4e 0%,#081a32 52%,#030a16 100%);padding:clamp(38px,5.5vw,76px) 0;border-block:1px solid #c6a271}",
  ".dfy-mock-panel{max-width:none;width:100%;margin:0;padding:0;background:transparent;border:0;border-radius:0;box-shadow:none}",
  ".dfy-mock-panel::before{display:none}",
  ".dfy-mock-corner{width:clamp(46px,6.4vw,104px);height:clamp(46px,6.4vw,104px)}",
  "@media(min-width:901px){.dfy-mock-actions{flex-wrap:nowrap}}",
  "@media(max-width:640px){.dfy-mock-section{padding:34px 0}.dfy-mock-panel{padding:0}.dfy-mock-actions{flex-wrap:wrap}.dfy-mock-proof-grid{grid-template-columns:1fr}}",
].join("");

const style = "<style>" + css + "</style>";
s = s.replace(anchor, "guaranteed.</p></div></section>" + style + "</main>");

fs.writeFileSync(p, s);
console.log("inserted", style.length, "chars");
