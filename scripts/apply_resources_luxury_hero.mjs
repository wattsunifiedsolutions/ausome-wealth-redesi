import fs from "node:fs";

const file = "src/content/dra-pages.ts";
let s = fs.readFileSync(file, "utf8");

// Locate resources entry
const start = s.indexOf("  resources: {");
if (start < 0) throw new Error("resources entry not found");
const end = s.indexOf('  "credit-repair": {', start);
if (end < 0) throw new Error("credit-repair boundary not found");

let entry = s.slice(start, end);

// Corner flourish SVG data URI (exact ornate acanthus filigree matching the executive design)
const cornerSvg = `data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%20160%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M6%20154%20L6%2048%20C6%2024%2024%206%2048%206%20L154%206%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M16%20154%20L16%2054%20C16%2033%2033%2016%2054%2016%20L154%2016%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%220.9%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M18%20114%20C18%2078%2036%2050%2068%2034%20C90%2022%20120%2019%20150%2019%22%20stroke%3D%22%23e8c77b%22%20stroke-width%3D%221.4%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M10%2084%20C10%2052%2028%2030%2060%2020%22%20stroke%3D%22%23f6dfa6%22%20stroke-width%3D%221.1%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M54%2054%20C46%2040%2034%2042%2032%2054%20C30%2068%2048%2076%2062%2064%20C76%2052%2066%2030%2050%2028%20C28%2024%2020%2052%2028%2074%20C36%2096%2066%2098%2084%2082%20C100%2068%2098%2042%2076%2034%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M34%2018%20C42%2026%2048%2034%2046%2042%20C40%2036%2034%2028%2028%2022%20Z%22%20fill%3D%22%23e8c77b%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M18%2034%20C26%2042%2034%2048%2042%2046%20C36%2040%2028%2034%2022%2028%20Z%22%20fill%3D%22%23e8c77b%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%223.2%22%20fill%3D%22%23fcebc0%22%2F%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%225.2%22%20stroke%3D%22%23d4af37%22%20stroke-width%3D%220.9%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2226%22%20cy%3D%2226%22%20r%3D%222%22%20fill%3D%22%23fcebc0%22%2F%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2240%22%20r%3D%221.6%22%20fill%3D%22%23d4af37%22%2F%3E%3Ccircle%20cx%3D%2294%22%20cy%3D%2216%22%20r%3D%221.8%22%20fill%3D%22%23d4af37%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2294%22%20r%3D%221.8%22%20fill%3D%22%23d4af37%22%2F%3E%3Cpath%20d%3D%22M6%2030%20L30%206%22%20stroke%3D%22%23f6dfa6%22%20stroke-width%3D%221.4%22%2F%3E%3C%2Fsvg%3E`;

// The new pure luxury typographic hero markup
const newHeroMarkup = `<section class="rd2-hero" aria-label="Resources &amp; Digital Products"><div class="rd2-hero-frame" aria-hidden="true"><div class="rd2-hero-corner rd2-hero-corner--tl"></div><div class="rd2-hero-corner rd2-hero-corner--tr"></div><div class="rd2-hero-corner rd2-hero-corner--bl"></div><div class="rd2-hero-corner rd2-hero-corner--br"></div></div><div class="rd2-inner"><div class="rd2-hero-content"><p class="rd2-eyebrow">RESOURCES &amp; DIGITAL PRODUCTS</p><div class="rd2-eyebrow-rule" aria-hidden="true"><svg width="180" height="14" viewBox="0 0 180 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 7h64M116 7h64" stroke="#d6b783" stroke-width="1" stroke-opacity="0.6"/><path d="M64 7c7-3.5 12-3.5 17 0-5 3.5-10 3.5-17 0z" fill="#d6b783" fill-opacity="0.8"/><path d="M99 7c7-3.5 12-3.5 17 0-5 3.5-10 3.5-17 0z" fill="#d6b783" fill-opacity="0.8"/><polygon points="90,2 95,7 90,12 85,7" fill="#f5dfb8" stroke="#d6b783" stroke-width="0.8"/></svg></div><h1>Your Financial Future<br>Starts <em>Here.</em></h1><p class="rd2-hero-subline">Expert-created guides, action plans, and digital resources to help you take the next step with confidence.</p><div class="rd2-hero-cta-wrap"><a class="rd2-btn gold rd2-hero-btn" href="#digital-products">Explore Digital Products</a></div><div class="rd2-hero-bottom-flourish" aria-hidden="true"><svg width="140" height="24" viewBox="0 0 140 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12h38M90 12h38" stroke="#d6b783" stroke-width="1.2" stroke-opacity="0.6"/><path d="M22 9h28M90 9h28M22 15h28M90 15h28" stroke="#d6b783" stroke-width="0.8" stroke-opacity="0.4"/><polygon points="70,3 80,12 70,21 60,12" stroke="#d6b783" stroke-width="1.3" fill="none"/><polygon points="70,7 75,12 70,17 65,12" fill="#f4e0b5" fill-opacity="0.8"/><path d="M56 12l-4-4M84 12l4-4M56 12l-4 4M84 12l4 4" stroke="#d6b783" stroke-width="1.2" stroke-linecap="round"/></svg></div></div></div></section>`;

// Replace old hero section
const heroRegex = /<section class="rd2-hero">[\s\S]*?<\/section>/;
if (!heroRegex.test(entry)) {
  throw new Error("rd2-hero section not found in resources entry");
}
entry = entry.replace(heroRegex, newHeroMarkup);

// Add dedicated hero override stylesheet right before </main>
const heroStyle = `<style>
/* ===== Resources: Pure Luxury Typographic Hero (matches /tax-preparation & executive mock) ===== */
main#main.dra-resource-directory .rd2 .rd2-hero {
  position: relative !important;
  width: 100% !important;
  min-height: 480px !important;
  box-sizing: border-box !important;
  background: linear-gradient(180deg, rgba(11,35,64,0.72) 0%, rgba(7,24,44,0.85) 100%), url('https://vibe.filesafe.space/1795100135767119492/assets/cb6a75c3-7449-4faf-9c56-fea599c83e85.png') center/cover no-repeat, #0b2340 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  padding: clamp(54px, 6.8vw, 88px) clamp(20px, 4vw, 48px) !important;
  overflow: hidden !important;
  isolation: isolate !important;
  border-bottom: 1px solid rgba(214,183,131,0.5) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero .rd2-hero-art,
main#main.dra-resource-directory .rd2 .rd2-hero .rd2-flyer-pair,
main#main.dra-resource-directory .rd2 .rd2-hero .rd2-book-scene {
  display: none !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-frame {
  position: absolute !important;
  inset: clamp(14px, 2.2vw, 32px) !important;
  border: 1px solid rgba(214, 180, 112, 0.75) !important;
  box-shadow: inset 0 0 0 4px #0b2340, inset 0 0 0 5px rgba(214, 180, 112, 0.45) !important;
  pointer-events: none !important;
  z-index: 1 !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-corner {
  position: absolute !important;
  width: clamp(38px, 4.2vw, 62px) !important;
  height: clamp(38px, 4.2vw, 62px) !important;
  background: url("${cornerSvg}") center/contain no-repeat !important;
  pointer-events: none !important;
  opacity: 0.95 !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-corner--tl {
  top: -2px !important;
  left: -2px !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-corner--tr {
  top: -2px !important;
  right: -2px !important;
  transform: scaleX(-1) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-corner--bl {
  bottom: -2px !important;
  left: -2px !important;
  transform: scaleY(-1) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-corner--br {
  bottom: -2px !important;
  right: -2px !important;
  transform: scale(-1, -1) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero .rd2-inner {
  position: relative !important;
  z-index: 2 !important;
  max-width: 860px !important;
  width: 100% !important;
  margin: 0 auto !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-content {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  width: 100% !important;
  max-width: 820px !important;
  margin: 0 auto !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero .rd2-eyebrow {
  font: 700 clamp(11px, 1.1vw, 13.5px)/1.3 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.22em !important;
  text-transform: uppercase !important;
  color: #d6b783 !important;
  margin: 0 auto 10px !important;
  text-align: center !important;
  display: block !important;
}
main#main.dra-resource-directory .rd2 .rd2-eyebrow-rule {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto 18px !important;
  line-height: 0 !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero h1 {
  font: 500 clamp(38px, 4.8vw, 68px)/1.1 "Noto Serif Display", "Cormorant Garamond", Georgia, serif !important;
  letter-spacing: -0.02em !important;
  color: #ffffff !important;
  text-align: center !important;
  margin: 0 auto 18px !important;
  text-wrap: balance !important;
  max-width: 780px !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero h1 em {
  font-family: inherit !important;
  font-style: italic !important;
  font-weight: 400 !important;
  color: #dfbe7f !important;
  text-shadow: 0 0 18px rgba(223, 190, 127, 0.3) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-subline {
  font: 400 clamp(15px, 1.2vw, 17.5px)/1.6 Montserrat, Arial, sans-serif !important;
  color: #e9e4d9 !important;
  max-width: 620px !important;
  margin: 0 auto 28px !important;
  text-align: center !important;
  text-wrap: pretty !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-cta-wrap {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: linear-gradient(180deg, #f0d49a 0%, #c99a5c 100%) !important;
  color: #0b2340 !important;
  -webkit-text-fill-color: #0b2340 !important;
  font: 700 14.5px/1 Arial, Montserrat, sans-serif !important;
  letter-spacing: 0.02em !important;
  padding: 14px 34px !important;
  min-height: 48px !important;
  border-radius: 6px !important;
  border: 1px solid rgba(255, 240, 200, 0.85) !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
  text-decoration: none !important;
  transition: transform .18s ease, box-shadow .18s ease, background .18s ease !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-btn:hover {
  background: linear-gradient(180deg, #fcebc4 0%, #d8a86a 100%) !important;
  transform: translateY(-1px) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.48) !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-btn:focus-visible {
  outline: 2px solid #d6b783 !important;
  outline-offset: 4px !important;
}
main#main.dra-resource-directory .rd2 .rd2-hero-bottom-flourish {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 24px auto 0 !important;
  line-height: 0 !important;
  opacity: 0.9 !important;
}
@media (max-width: 760px) {
  main#main.dra-resource-directory .rd2 .rd2-hero {
    min-height: 0 !important;
    padding: 44px 18px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero-frame {
    inset: 10px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero-corner {
    width: 32px !important;
    height: 32px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero h1 {
    font-size: clamp(30px, 7.5vw, 42px) !important;
    line-height: 1.15 !important;
    margin-bottom: 14px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero-subline {
    font-size: 15px !important;
    line-height: 1.55 !important;
    margin-bottom: 22px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero-btn {
    width: auto !important;
    min-width: 200px !important;
    max-width: 100% !important;
    padding: 13px 26px !important;
  }
  main#main.dra-resource-directory .rd2 .rd2-hero-bottom-flourish {
    margin-top: 18px !important;
  }
}
</style>`;

entry = entry + heroStyle;

s = s.slice(0, start) + entry + s.slice(end);
fs.writeFileSync(file, s, "utf8");
console.log("Successfully updated resources hero in src/content/dra-pages.ts");
