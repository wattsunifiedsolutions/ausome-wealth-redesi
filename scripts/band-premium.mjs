import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");
const before = s;

/* ---------- 1. swap the band texture for the clean continuous parchment ---------- */
const b64 = fs.readFileSync("/tmp/browser/band/parchment2.b64", "utf8").trim();
const texStart = s.indexOf('--dt-texture:url("data:image/webp;base64,');
if (texStart < 0) throw new Error("texture var not found");
const uriStart = s.indexOf("base64,", texStart) + 7;
const uriEnd = s.indexOf('"', uriStart);
s = s.slice(0, uriStart) + b64 + s.slice(uriEnd);

/* ---------- 2. append the authoritative premium band CSS ---------- */
const CSS = `
/* ===== Premium connected band (draft): one continuous parchment, matched button set ===== */
#main .dra-tools-band{
  background:
    radial-gradient(125% 130% at 4% 0%, rgba(255,254,250,.72), rgba(255,254,250,0) 58%),
    radial-gradient(115% 140% at 97% 100%, rgba(203,171,120,.22), rgba(203,171,120,0) 64%),
    var(--dt-texture) 0 0/100% 100% no-repeat,
    #f4ecdc !important;
  padding:0 !important;
  border-top:1px solid rgba(160,124,71,.20) !important;
  border-bottom:0 !important;
}
#main .dra-tools-band::after{
  content:"" !important;display:block !important;height:5px !important;
  background:linear-gradient(90deg,#b8945c 0%,#e8d3a4 32%,#f4e8cc 50%,#e8d3a4 68%,#b8945c 100%) !important;
  box-shadow:0 -1px 0 rgba(160,124,71,.30),0 1px 0 rgba(255,255,255,.55) !important;
}
/* --- mentor row: real text on the shared parchment --- */
#main .dra-tools-band #tax-training{
  position:relative !important;display:grid !important;
  grid-template-columns:minmax(0,1.12fr) minmax(0,1fr) auto !important;
  align-items:center !important;gap:clamp(20px,2.6vw,44px) !important;
  width:100% !important;max-width:1320px !important;margin:0 auto !important;
  aspect-ratio:auto !important;background:none !important;overflow:visible !important;
  padding:clamp(34px,3.6vw,56px) clamp(24px,5vw,72px) clamp(28px,3vw,44px) !important;
  border-bottom:1px solid rgba(160,124,71,.38) !important;box-sizing:border-box !important;
}
#main .dra-tools-band #tax-training :is(h2,ul){
  position:static !important;width:auto !important;height:auto !important;
  overflow:visible !important;clip-path:none !important;
}
#main .dra-tools-band #tax-training > * + *{
  border-left:1px solid rgba(160,124,71,.28) !important;
  padding-left:clamp(20px,2.6vw,44px) !important;
}
#main .dra-tools-band #tax-training h2{
  margin:0 !important;color:#101e32 !important;
  font:700 clamp(23px,2.45vw,36px)/1.08 "Noto Serif Display",Georgia,serif !important;
  letter-spacing:-.025em !important;text-align:left !important;text-wrap:balance !important;
}
#main .dra-tools-band #tax-training h2 em{
  display:block !important;color:#997442 !important;font-style:italic !important;font-weight:600 !important;
}
#main .dra-tools-band #tax-training .dt-list{
  display:grid !important;gap:11px !important;margin:0 !important;padding:0 !important;
  list-style:none !important;color:#22344b !important;
  font:600 clamp(12px,1.02vw,15px)/1.3 Raleway,Arial,sans-serif !important;
}
#main .dra-tools-band #tax-training .dt-list li{display:flex !important;gap:10px !important;align-items:center !important}
#main .dra-tools-band #tax-training .dt-list li:before{
  content:"\\2713" !important;display:grid !important;place-items:center !important;
  flex:0 0 19px !important;width:19px !important;height:19px !important;border-radius:50% !important;
  background:linear-gradient(180deg,#e6cd9a,#b8945c) !important;color:#fff !important;
  font:700 12px/1 Arial,sans-serif !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.45),0 1px 2px rgba(11,25,44,.18) !important;
}
#main .dra-tools-band .dt-mentor-action{border:0 !important;padding:0 !important}
#main .dra-tools-band .dt-mentor-action a{
  position:static !important;left:auto !important;top:auto !important;
  width:auto !important;height:auto !important;
  display:inline-flex !important;align-items:center !important;justify-content:center !important;
  min-height:50px !important;padding:15px 28px !important;
  background:linear-gradient(180deg,#1c3c61 0%,#0b192e 100%) !important;
  color:#f6f1e6 !important;border:1px solid rgba(214,183,131,.55) !important;border-radius:6px !important;
  box-shadow:0 2px 0 rgba(11,25,44,.30),0 10px 22px rgba(11,25,44,.20) !important;
  font:700 12.5px/1.2 Raleway,Arial,sans-serif !important;
  letter-spacing:.09em !important;text-transform:uppercase !important;
  white-space:normal !important;text-align:center !important;text-decoration:none !important;
  transition:transform .18s ease,box-shadow .18s ease,filter .18s ease !important;
}
#main .dra-tools-band .dt-mentor-action a:hover{
  transform:translateY(-1px) !important;filter:brightness(1.10) !important;
  box-shadow:0 3px 0 rgba(11,25,44,.30),0 14px 28px rgba(11,25,44,.26) !important;
}
/* --- tools row: balanced three areas, no dead gap --- */
#main .dra-tools-band #resources.programs{
  display:grid !important;
  grid-template-columns:minmax(0,1fr) minmax(0,1.02fr) minmax(0,1.02fr) !important;
  align-items:stretch !important;gap:clamp(20px,2.4vw,36px) !important;
  width:100% !important;max-width:1320px !important;margin:0 auto !important;
  padding:clamp(30px,3.2vw,48px) clamp(24px,5vw,72px) clamp(34px,3.6vw,56px) !important;
  text-align:left !important;box-sizing:border-box !important;
}
#main .dra-tools-band #resources.programs .dt-programs-head{
  grid-column:auto !important;min-width:0 !important;align-self:start !important;
}
#main .dra-tools-band #resources.programs h2{
  grid-column:auto !important;width:auto !important;max-width:none !important;
  text-align:left !important;margin:0 !important;color:#101e32 !important;
  font:700 clamp(22px,2.02vw,31px)/1.1 "Noto Serif Display",Georgia,serif !important;
  letter-spacing:-.02em !important;text-wrap:balance !important;
}
#main .dra-tools-band #resources.programs h2 em{
  display:block !important;color:#997442 !important;font-weight:600 !important;font-style:italic !important;
}
#main .dra-tools-band #resources.programs .dt-rule{
  display:block !important;width:58px !important;height:2px !important;border-radius:2px !important;
  background:linear-gradient(90deg,#b8945c,#e6cd9a) !important;margin:16px 0 0 !important;
}
#main .dra-tools-band #resources.programs article{
  position:relative !important;display:grid !important;
  grid-template-columns:minmax(0,46%) minmax(0,1fr) !important;
  align-items:stretch !important;gap:clamp(12px,1.2vw,18px) !important;
  background:transparent !important;border:0 !important;box-shadow:none !important;
  padding:0 !important;min-width:0 !important;text-align:left !important;
}
#main .dra-tools-band #resources.programs img{
  display:block !important;width:100% !important;height:auto !important;
  max-width:100% !important;object-fit:contain !important;object-position:center top !important;
  border:1px solid rgba(160,124,71,.28) !important;border-radius:6px !important;
  padding:0 !important;background:transparent !important;
  box-shadow:0 10px 24px rgba(11,25,44,.15) !important;
}
#main .dra-tools-band #resources.programs .dt-product-copy{
  display:flex !important;flex-direction:column !important;align-items:flex-start !important;
  min-width:0 !important;height:100% !important;
}
#main .dra-tools-band #resources.programs h3{
  font:700 clamp(16px,1.32vw,20px)/1.15 "Noto Serif Display",Georgia,serif !important;
  color:#101e32 !important;margin:0 0 8px !important;text-align:left !important;text-wrap:balance !important;
}
#main .dra-tools-band #resources.programs p{
  font:500 clamp(12px,.92vw,14px)/1.55 Montserrat,Arial,sans-serif !important;
  color:#1d334d !important;margin:0 0 14px !important;text-align:left !important;text-wrap:pretty !important;
}
#main .dra-tools-band #resources.programs article a.dt-product-button{
  margin-top:auto !important;
  display:inline-flex !important;align-items:center !important;justify-content:center !important;
  min-height:44px !important;padding:12px 20px !important;
  background:linear-gradient(180deg,#f0dcae 0%,#d8b67c 52%,#c19a5c 100%) !important;
  color:#0b192e !important;border:1px solid #b08e52 !important;border-radius:6px !important;
  box-shadow:0 2px 0 rgba(150,116,64,.42),0 8px 18px rgba(11,25,44,.16) !important;
  font:700 12px/1.2 Raleway,Arial,sans-serif !important;letter-spacing:.09em !important;
  text-transform:uppercase !important;text-decoration:none !important;
  transition:transform .18s ease,box-shadow .18s ease,filter .18s ease !important;
}
#main .dra-tools-band #resources.programs article a.dt-product-button:hover{
  transform:translateY(-1px) !important;filter:brightness(1.05) !important;
  box-shadow:0 3px 0 rgba(150,116,64,.42),0 12px 24px rgba(11,25,44,.22) !important;
}
@media(max-width:700px){
  #main .dra-tools-band #tax-training{
    grid-template-columns:1fr !important;gap:18px !important;
    padding:30px 20px 26px !important;
  }
  #main .dra-tools-band #tax-training > * + *{
    border-left:0 !important;padding-left:0 !important;
  }
  #main .dra-tools-band #tax-training h2{font-size:26px !important}
  #main .dra-tools-band .dt-mentor-action{width:100% !important}
  #main .dra-tools-band .dt-mentor-action a{width:100% !important;min-height:52px !important}
  #main .dra-tools-band #resources.programs{
    grid-template-columns:1fr !important;gap:24px !important;padding:26px 20px 32px !important;
  }
  #main .dra-tools-band #resources.programs .dt-programs-head{grid-column:auto !important}
  #main .dra-tools-band #resources.programs article{
    grid-template-columns:minmax(0,38%) minmax(0,1fr) !important;gap:14px !important;
  }
  #main .dra-tools-band #resources.programs h3{font-size:17px !important}
  #main .dra-tools-band #resources.programs p{font-size:13px !important}
  #main .dra-tools-band #resources.programs article a.dt-product-button{
    min-height:48px !important;width:100% !important;
  }
}
`;

const bandIdx = s.indexOf('<div class="dra-tools-band">');
if (bandIdx < 0) throw new Error("band markup not found");
const styleEnd = s.lastIndexOf("</style>", bandIdx);
if (styleEnd < 0) throw new Error("style end not found");
s = s.slice(0, styleEnd) + CSS + s.slice(styleEnd);

if (s === before) throw new Error("no changes applied");
fs.writeFileSync(file, s);
console.log("ok: parchment swapped + premium band CSS appended at", styleEnd);
