import fs from "fs";

const p = "src/content/dra-pages.ts";
let s = fs.readFileSync(p, "utf8");

// Locate existing dfy-mock-section or dfy-dfy
let startIdx = s.indexOf('<style>\\n.dfy-mock-section');
if (startIdx === -1) {
  startIdx = s.indexOf('<style>\\n.dfy-dfy');
}
if (startIdx === -1) {
  throw new Error("Could not find start of section");
}
const endTag = '</section>';
const endIdx = s.indexOf(endTag, startIdx + 3000);
if (endIdx === -1) {
  throw new Error("Could not find end of section");
}

console.log("Replacing section from index", startIdx, "to", endIdx + endTag.length);

// 1. Top Shield Badge with filigree wings, star sparkle, and horizontal flourish bars
const shieldBadgeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 88" fill="none" class="dfy-mock-shield">
  <!-- Top Star Sparkle -->
  <path d="M160 4 L162.5 13 L172 15 L162.5 17 L160 26 L157.5 17 L148 15 L157.5 13 Z" fill="#fae8ba" stroke="#d4af37" stroke-width="0.75"/>
  <circle cx="160" cy="15" r="1.5" fill="#fff"/>
  
  <!-- Outer Shield Crest -->
  <path d="M160 19 C178 19 187 25 187 40 C187 58 171 70 160 76 C149 70 133 58 133 40 C133 25 142 19 160 19 Z" fill="url(#shieldGrad)" stroke="#e8c77b" stroke-width="1.8"/>
  
  <!-- Inner Shield -->
  <path d="M160 24 C173 24 180 29 180 40 C180 54 168 64 160 69 C152 64 140 54 140 40 C140 29 147 24 160 24 Z" fill="#081b33" stroke="#c9a24b" stroke-width="1.2"/>
  
  <!-- Checkmark inside Shield -->
  <path d="M151 42 L157 48 L170 34" stroke="#f6dfa6" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/>
  
  <!-- Left Filigree Wings & Horizontal flourish -->
  <path d="M133 36 C112 30 88 38 70 48 C60 54 48 64 32 62 C20 60 24 48 36 46 C52 43 66 38 82 30 C100 22 118 24 133 28" stroke="#d4af37" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M133 44 C118 42 102 47 88 54 C74 61 58 67 44 65 C36 63 38 55 48 53 C64 50 80 44 96 36" stroke="#e8c77b" stroke-width="0.85" opacity="0.8" stroke-linecap="round"/>
  <path d="M130 52 L60 52 C48 52 38 48 30 42" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.65"/>
  <circle cx="32" cy="62" r="1.8" fill="#fae8ba"/>
  <circle cx="48" cy="53" r="1.4" fill="#fae8ba"/>
  <circle cx="82" cy="30" r="1.2" fill="#d4af37"/>
  
  <!-- Right Filigree Wings & Horizontal flourish -->
  <path d="M187 36 C208 30 232 38 250 48 C260 54 272 64 288 62 C300 60 296 48 284 46 C268 43 254 38 238 30 C220 22 202 24 187 28" stroke="#d4af37" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M187 44 C202 42 218 47 232 54 C246 61 262 67 276 65 C284 63 282 55 272 53 C256 50 240 44 224 36" stroke="#e8c77b" stroke-width="0.85" opacity="0.8" stroke-linecap="round"/>
  <path d="M190 52 L260 52 C272 52 282 48 290 42" stroke="#d4af37" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.65"/>
  <circle cx="288" cy="62" r="1.8" fill="#fae8ba"/>
  <circle cx="272" cy="53" r="1.4" fill="#fae8ba"/>
  <circle cx="238" cy="30" r="1.2" fill="#d4af37"/>

  <!-- Under Shield Accent & Diamond -->
  <path d="M142 72 C126 77 106 79 84 79" stroke="#d4af37" stroke-width="0.9" opacity="0.75"/>
  <path d="M178 72 C194 77 214 79 236 79" stroke="#d4af37" stroke-width="0.9" opacity="0.75"/>
  <path d="M160 76 L162.5 79.5 L160 83 L157.5 79.5 Z" fill="#fae8ba"/>

  <defs>
    <linearGradient id="shieldGrad" x1="133" y1="19" x2="187" y2="76" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#faebd0"/>
      <stop offset="48%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#916c1f"/>
    </linearGradient>
  </defs>
</svg>`;

// 2. Corner Filigree SVG (matching the Baroque gold flourishes in the mock)
const cornerFiligreeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
  <!-- Outer framing lines with corner loops -->
  <path d="M6 154 L6 48 C6 24 24 6 48 6 L154 6" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M16 154 L16 54 C16 33 33 16 54 16 L154 16" stroke="#d4af37" stroke-width="0.9" opacity="0.6"/>
  
  <!-- Sweeping gold curves and acanthus scroll volutes -->
  <path d="M18 114 C18 78 36 50 68 34 C90 22 120 19 150 19" stroke="#e8c77b" stroke-width="1.4" opacity="0.9"/>
  <path d="M10 84 C10 52 28 30 60 20" stroke="#f6dfa6" stroke-width="1.1" opacity="0.8"/>
  
  <!-- Center corner spiral volute -->
  <path d="M54 54 C46 40 34 42 32 54 C30 68 48 76 62 64 C76 52 66 30 50 28 C28 24 20 52 28 74 C36 96 66 98 84 82 C100 68 98 42 76 34" stroke="#d4af37" stroke-width="1.45" stroke-linecap="round"/>
  
  <!-- Acanthus leafy accents -->
  <path d="M34 18 C42 26 48 34 46 42 C40 36 34 28 28 22 Z" fill="#e8c77b" opacity="0.9"/>
  <path d="M18 34 C26 42 34 48 42 46 C36 40 28 34 22 28 Z" fill="#e8c77b" opacity="0.9"/>
  
  <!-- Beads and pearls -->
  <circle cx="11" cy="11" r="3.2" fill="#fcebc0"/>
  <circle cx="11" cy="11" r="5.2" stroke="#d4af37" stroke-width="0.9" opacity="0.8"/>
  <circle cx="26" cy="26" r="2" fill="#fcebc0"/>
  <circle cx="40" cy="40" r="1.6" fill="#d4af37"/>
  <circle cx="94" cy="16" r="1.8" fill="#d4af37"/>
  <circle cx="16" cy="94" r="1.8" fill="#d4af37"/>
  
  <!-- Corner notched accent -->
  <path d="M6 30 L30 6" stroke="#f6dfa6" stroke-width="1.4"/>
</svg>`;

const cornerUrl = `url("data:image/svg+xml,${encodeURIComponent(cornerFiligreeSvg)}")`;

// 3. Card decorative corner ornament SVG (delicate gold notched brackets in card corners)
const cardCornerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
  <path d="M3 21 V7 C3 4.8 4.8 3 7 3 H21" stroke="#d4af37" stroke-width="1.2" stroke-linecap="round"/>
  <circle cx="5" cy="5" r="1" fill="#c99a46"/>
</svg>`;

const cardCornerUrl = `url("data:image/svg+xml,${encodeURIComponent(cardCornerSvg)}")`;

// 4. Subtle background watermark
const watermarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" fill="none" opacity="0.09">
  <!-- Left shield and upward chart -->
  <g transform="translate(60, 150) scale(1.6)" stroke="#d4af37" stroke-width="1.2">
    <path d="M40 10 C60 10 70 18 70 38 C70 60 52 75 40 85 C28 75 10 60 10 38 C10 18 20 10 40 10 Z"/>
    <path d="M40 16 C55 16 63 22 63 38 C63 56 48 68 40 76 C32 68 17 56 17 38 C17 22 25 16 40 16 Z" stroke-dasharray="3 3"/>
    <path d="M30 42 L37 49 L52 34" stroke-width="2"/>
    <path d="M80 85 L140 35 L160 50 L210 15" stroke-linecap="round"/>
    <path d="M198 15 H210 V27" stroke-linecap="round"/>
    <rect x="90" y="65" width="10" height="20" rx="1"/>
    <rect x="115" y="55" width="10" height="30" rx="1"/>
    <rect x="140" y="45" width="10" height="40" rx="1"/>
    <rect x="165" y="30" width="10" height="55" rx="1"/>
  </g>
  <!-- Right upward chart and circular rays -->
  <g transform="translate(920, 150) scale(1.6)" stroke="#d4af37" stroke-width="1.2">
    <path d="M10 85 L60 40 L85 55 L130 15" stroke-linecap="round"/>
    <path d="M118 15 H130 V27" stroke-linecap="round"/>
    <rect x="20" y="65" width="10" height="20" rx="1"/>
    <rect x="45" y="50" width="10" height="35" rx="1"/>
    <rect x="70" y="42" width="10" height="43" rx="1"/>
    <rect x="95" y="25" width="10" height="60" rx="1"/>
    <path d="M-10 100 C40 20 120 10 160 50" stroke-width="0.8" stroke-dasharray="4 4"/>
  </g>
</svg>`;

const watermarkUrl = `url("data:image/svg+xml,${encodeURIComponent(watermarkSvg)}")`;

// CSS Styles
const css = `<style>
.dfy-mock-section {
  position: relative;
  background: #f7efe2;
  padding: clamp(28px, 4.5vw, 64px) 0;
}
.dfy-mock-panel {
  position: relative;
  isolation: isolate;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(40px, 5.5vw, 76px) clamp(20px, 4.5vw, 64px) clamp(38px, 5vw, 68px);
  background: radial-gradient(ellipse at 50% 26%, #0f2c4e 0%, #081a32 50%, #030a16 100%);
  border: 1.5px solid #d4af37;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(7, 23, 45, 0.4), inset 0 1px 0 rgba(250, 232, 186, 0.45);
  text-align: center;
  overflow: hidden;
  color: #f7f1e6;
}
.dfy-mock-panel::before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(214, 183, 131, 0.38);
  border-radius: 13px;
  pointer-events: none;
}
.dfy-mock-watermark {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: ${watermarkUrl} center/cover no-repeat;
}
.dfy-mock-corner {
  position: absolute;
  width: clamp(56px, 9vw, 120px);
  height: clamp(56px, 9vw, 120px);
  background: ${cornerUrl} center/contain no-repeat;
  pointer-events: none;
  opacity: 0.96;
  z-index: 1;
}
.dfy-mock-corner--tl { top: 12px; left: 12px; }
.dfy-mock-corner--tr { top: 12px; right: 12px; transform: scaleX(-1); }
.dfy-mock-corner--br { bottom: 12px; right: 12px; transform: scale(-1); }
.dfy-mock-corner--bl { bottom: 12px; left: 12px; transform: scaleY(-1); }

/* Center Shield Badge */
.dfy-mock-shield-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 12px;
}
.dfy-mock-shield {
  width: clamp(160px, 18vw, 240px);
  height: auto;
  display: block;
  filter: drop-shadow(0 4px 14px rgba(212, 175, 55, 0.35));
}

/* Headline & Subcopy */
.dfy-mock-headline {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 700;
  font-size: clamp(44px, 5.2vw, 76px);
  line-height: 1.05;
  letter-spacing: -0.015em;
  color: #ffffff;
  margin: 0 0 12px;
  text-shadow: 0 3px 20px rgba(0, 0, 0, 0.6);
}
.dfy-mock-gold-title {
  background: linear-gradient(135deg, #fae9bd 0%, #e5be70 45%, #b9862f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  padding-left: 0.12em;
}
.dfy-mock-subcopy {
  font-family: "Montserrat", Arial, sans-serif;
  font-size: clamp(17px, 1.7vw, 23px);
  font-weight: 400;
  line-height: 1.45;
  letter-spacing: 0.015em;
  color: #ebe2d4;
  margin: 0 auto 18px;
  max-width: 720px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

/* Delicate Gold Divider */
.dfy-mock-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: min(340px, 80%);
  margin: 0 auto clamp(26px, 3.2vw, 36px);
}
.dfy-div-line {
  flex: 1;
  height: 1px;
}
.dfy-div-line:first-child {
  background: linear-gradient(90deg, transparent, rgba(228, 190, 108, 0.85));
}
.dfy-div-line:last-child {
  background: linear-gradient(90deg, rgba(228, 190, 108, 0.85), transparent);
}
.dfy-mock-gem {
  color: #e5be70;
  font-size: 15px;
  line-height: 1;
  filter: drop-shadow(0 0 5px rgba(229, 190, 112, 0.8));
}

/* Action Buttons (Strictly Pill-shaped, overriding global styles) */
.dfy-mock-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(14px, 2.2vw, 26px);
  flex-wrap: wrap;
  margin: 0 auto clamp(38px, 4.8vw, 60px);
}
html body main .dfy-mock-btn-gold,
.dfy-mock-btn-gold {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 12px !important;
  min-height: 54px !important;
  padding: 14px clamp(26px, 2.8vw, 42px) !important;
  border-radius: 9999px !important;
  background: linear-gradient(180deg, #fcedc5 0%, #e4be6c 48%, #c59338 100%) !important;
  color: #07172d !important;
  -webkit-text-fill-color: #07172d !important;
  font-family: Arial, sans-serif !important;
  font-weight: 800 !important;
  font-size: clamp(15.5px, 1.25vw, 18px) !important;
  letter-spacing: 0.02em !important;
  text-decoration: none !important;
  border: 1px solid #fae8ba !important;
  box-shadow: 0 8px 24px rgba(228, 190, 108, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.65) !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease !important;
  white-space: nowrap !important;
}
html body main .dfy-mock-btn-gold:hover,
.dfy-mock-btn-gold:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 30px rgba(228, 190, 108, 0.5) !important;
  filter: brightness(1.05) !important;
}
.dfy-mock-btn-circle-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1.8px solid #07172d;
  color: #07172d;
  flex-shrink: 0;
}
html body main .dfy-mock-btn-outline,
.dfy-mock-btn-outline {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 12px !important;
  min-height: 54px !important;
  padding: 14px clamp(26px, 2.8vw, 42px) !important;
  border-radius: 9999px !important;
  background: rgba(7, 23, 45, 0.55) !important;
  backdrop-filter: blur(8px) !important;
  color: #fbf7ee !important;
  -webkit-text-fill-color: #fbf7ee !important;
  font-family: Arial, sans-serif !important;
  font-weight: 700 !important;
  font-size: clamp(15.5px, 1.25vw, 18px) !important;
  letter-spacing: 0.02em !important;
  text-decoration: none !important;
  border: 1.6px solid rgba(228, 190, 108, 0.85) !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28) !important;
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease !important;
  white-space: nowrap !important;
}
html body main .dfy-mock-btn-outline:hover,
.dfy-mock-btn-outline:hover {
  background: rgba(228, 190, 108, 0.16) !important;
  border-color: #fcedc5 !important;
  transform: translateY(-2px) !important;
}
.dfy-mock-btn-gold:focus-visible,
.dfy-mock-btn-outline:focus-visible {
  outline: 3px solid #e4be6c !important;
  outline-offset: 3px !important;
}

/* 4 Trust Proof Cards */
.dfy-mock-proof-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(14px, 2vw, 24px);
  max-width: 1140px;
  margin: 0 auto;
}
.dfy-mock-card {
  position: relative;
  background: linear-gradient(180deg, #fffef9 0%, #f7f1e4 100%);
  border: 1px solid rgba(206, 172, 110, 0.85);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  padding: clamp(22px, 2.5vw, 32px) clamp(14px, 1.6vw, 22px);
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.dfy-mock-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.36);
}

/* Delicate card corner notches */
.dfy-mock-card-corner {
  position: absolute;
  width: 16px;
  height: 16px;
  background: ${cardCornerUrl} center/contain no-repeat;
  pointer-events: none;
  opacity: 0.8;
}
.dfy-mock-card-corner--tl { top: 6px; left: 6px; }
.dfy-mock-card-corner--tr { top: 6px; right: 6px; transform: scaleX(-1); }
.dfy-mock-card-corner--br { bottom: 6px; right: 6px; transform: scale(-1); }
.dfy-mock-card-corner--bl { bottom: 6px; left: 6px; transform: scaleY(-1); }

/* Double gold circular badge icon */
.dfy-mock-card-icon {
  width: clamp(54px, 4.8vw, 66px);
  height: clamp(54px, 4.8vw, 66px);
  border-radius: 50%;
  border: 1.8px solid #d4af37;
  background: radial-gradient(circle at 35% 30%, #fffdf8 0%, #f5e9ce 100%);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.22), inset 0 0 0 3px rgba(255, 255, 255, 0.75), inset 0 0 0 4px rgba(212, 175, 55, 0.4);
  margin: 0 auto clamp(12px, 1.4vw, 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.dfy-mock-card-icon svg {
  width: clamp(26px, 2.4vw, 32px);
  height: clamp(26px, 2.4vw, 32px);
  display: block;
}

/* Card titles and descriptions */
.dfy-mock-card-title {
  font-family: Georgia, "Times New Roman", serif !important;
  font-weight: 700 !important;
  font-size: clamp(18px, 1.4vw, 22px) !important;
  line-height: 1.25 !important;
  color: #07172d !important;
  -webkit-text-fill-color: #07172d !important;
  margin: 0 0 6px !important;
  letter-spacing: -0.01em !important;
}
.dfy-mock-card-desc {
  font-family: "Montserrat", Arial, sans-serif !important;
  font-size: clamp(13px, 1vw, 15px) !important;
  font-weight: 500 !important;
  line-height: 1.4 !important;
  color: #455a71 !important;
  -webkit-text-fill-color: #455a71 !important;
  margin: 0 !important;
}

/* Responsive: 2x2 grid on mobile for compact, balanced presentation matching desktop */
@media (max-width: 900px) {
  .dfy-mock-proof-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}
@media (max-width: 640px) {
  .dfy-mock-panel {
    padding: 34px 14px 28px;
    border-radius: 16px;
  }
  .dfy-mock-corner {
    width: 48px;
    height: 48px;
  }
  .dfy-mock-actions {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
    margin-bottom: 28px;
  }
  html body main .dfy-mock-btn-gold,
  html body main .dfy-mock-btn-outline {
    width: 100% !important;
    justify-content: center !important;
    padding: 13px 20px !important;
  }
  .dfy-mock-proof-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .dfy-mock-card {
    padding: 16px 8px;
    border-radius: 14px;
  }
  .dfy-mock-card-icon {
    width: 46px;
    height: 46px;
    margin-bottom: 8px;
  }
  .dfy-mock-card-icon svg {
    width: 22px;
    height: 22px;
  }
  .dfy-mock-card-title {
    font-size: 15px !important;
    margin-bottom: 4px !important;
  }
  .dfy-mock-card-desc {
    font-size: 12px !important;
    line-height: 1.3 !important;
  }
}
</style>`;

// HTML Structure
const html = `<section class="dfy-mock-section" aria-labelledby="dfy-mock-title">
  <div class="dfy-width">
    <div class="dfy-mock-panel">
      <!-- Watermark background illustration -->
      <span class="dfy-mock-watermark" aria-hidden="true"></span>
      
      <!-- Ornate Gold Filigree Corners -->
      <span class="dfy-mock-corner dfy-mock-corner--tl" aria-hidden="true"></span>
      <span class="dfy-mock-corner dfy-mock-corner--tr" aria-hidden="true"></span>
      <span class="dfy-mock-corner dfy-mock-corner--bl" aria-hidden="true"></span>
      <span class="dfy-mock-corner dfy-mock-corner--br" aria-hidden="true"></span>
      
      <!-- Top Center Gold Shield Badge -->
      <div class="dfy-mock-shield-wrap" aria-hidden="true">
        ${shieldBadgeSvg}
      </div>
      
      <!-- Headline & Subcopy -->
      <h2 id="dfy-mock-title" class="dfy-mock-headline">Prefer <span class="dfy-mock-gold-title">Done For You</span></h2>
      <p class="dfy-mock-subcopy">Let our team handle your credit repair process</p>
      
      <!-- Delicate Gold Divider -->
      <div class="dfy-mock-divider" aria-hidden="true">
        <span class="dfy-div-line"></span>
        <span class="dfy-mock-gem">❖</span>
        <span class="dfy-div-line"></span>
      </div>
      
      <!-- Action Buttons -->
      <div class="dfy-mock-actions">
        <a class="dfy-mock-btn-gold" href="#diy-kickoff">
          Get Started Today
          <span class="dfy-mock-btn-circle-arrow" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 10h8m-3-3l3 3-3 3"/>
            </svg>
          </span>
        </a>
        <a class="dfy-mock-btn-outline" href="/book-a-consultation">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#e5be70" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
            <circle cx="8" cy="14" r="1" fill="#e5be70"/>
            <circle cx="12" cy="14" r="1" fill="#e5be70"/>
            <circle cx="16" cy="14" r="1" fill="#e5be70"/>
            <circle cx="8" cy="18" r="1" fill="#e5be70"/>
            <circle cx="12" cy="18" r="1" fill="#e5be70"/>
          </svg>
          Book Consultation
        </a>
      </div>
      
      <!-- 4 Trust Proof Cards -->
      <div class="dfy-mock-proof-grid">
        <!-- Card 1: Proven Results -->
        <div class="dfy-mock-card">
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tr" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--bl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--br" aria-hidden="true"></span>
          <div class="dfy-mock-card-icon" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" stroke="#c99a46" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 3 C19 3 22 5.5 22 11.5 C22 18.5 17.5 23 14 25 C10.5 23 6 18.5 6 11.5 C6 5.5 9 3 14 3 Z" fill="rgba(214, 183, 131, 0.18)"/>
              <path d="M10 12.5 L12.5 15 L18 9.5" stroke-width="2.3"/>
            </svg>
          </div>
          <h3 class="dfy-mock-card-title">Proven Results</h3>
          <p class="dfy-mock-card-desc">A track record you can trust</p>
        </div>
        
        <!-- Card 2: Certified Experts -->
        <div class="dfy-mock-card">
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tr" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--bl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--br" aria-hidden="true"></span>
          <div class="dfy-mock-card-icon" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" stroke="#c99a46" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <!-- Center large star -->
              <path d="M14 4 L16 9.5 L21.5 10 L17.5 13.8 L18.8 19.5 L14 16.5 L9.2 19.5 L10.5 13.8 L6.5 10 L12 9.5 Z" fill="rgba(214, 183, 131, 0.22)"/>
              <!-- Flanking small stars -->
              <path d="M6 14.5 L7 17.5 L10 17.8 L7.8 19.8 L8.5 22.8 L6 21.2 L3.5 22.8 L4.2 19.8 L2 17.8 L5 17.5 Z" fill="rgba(214, 183, 131, 0.15)" stroke-width="1.2"/>
              <path d="M22 14.5 L23 17.5 L26 17.8 L23.8 19.8 L24.5 22.8 L22 21.2 L19.5 22.8 L20.2 19.8 L18 17.8 L21 17.5 Z" fill="rgba(214, 183, 131, 0.15)" stroke-width="1.2"/>
            </svg>
          </div>
          <h3 class="dfy-mock-card-title">Certified Experts</h3>
          <p class="dfy-mock-card-desc">Experienced credit specialists</p>
        </div>
        
        <!-- Card 3: Secure & Confidential -->
        <div class="dfy-mock-card">
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tr" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--bl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--br" aria-hidden="true"></span>
          <div class="dfy-mock-card-icon" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" stroke="#c99a46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <!-- Padlock -->
              <rect x="7" y="11" width="14" height="13" rx="3" fill="rgba(214, 183, 131, 0.15)"/>
              <path d="M10 11 V8 C10 5.8 11.8 4 14 4 C16.2 4 18 5.8 18 8 V11"/>
              <circle cx="14" cy="16.5" r="1.5" fill="#c99a46"/>
              <path d="M14 18 V20.5"/>
            </svg>
          </div>
          <h3 class="dfy-mock-card-title">Secure &amp; Confidential</h3>
          <p class="dfy-mock-card-desc">Your information stays private</p>
        </div>
        
        <!-- Card 4: Personalized Plan -->
        <div class="dfy-mock-card">
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--tr" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--bl" aria-hidden="true"></span>
          <span class="dfy-mock-card-corner dfy-mock-card-corner--br" aria-hidden="true"></span>
          <div class="dfy-mock-card-icon" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" stroke="#c99a46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <!-- Bar chart -->
              <rect x="5" y="17" width="3.5" height="7" rx="0.8" fill="rgba(214, 183, 131, 0.15)"/>
              <rect x="10.5" y="13" width="3.5" height="11" rx="0.8" fill="rgba(214, 183, 131, 0.2)"/>
              <rect x="16" y="9" width="3.5" height="15" rx="0.8" fill="rgba(214, 183, 131, 0.25)"/>
              <rect x="21.5" y="5" width="3.5" height="19" rx="0.8" fill="rgba(214, 183, 131, 0.3)"/>
              <!-- Upward trend arrow -->
              <path d="M6 14 L12 9.5 L17 11.5 L24 4.5" stroke-width="2.1"/>
              <path d="M19.5 4.5 H24 V9" stroke-width="2.1"/>
            </svg>
          </div>
          <h3 class="dfy-mock-card-title">Personalized Plan</h3>
          <p class="dfy-mock-card-desc">Tailored to your goals</p>
        </div>
      </div>
    </div>
  </div>
</section>`;

// Replace old section with refined one
const replacement = (css + html).replace(/\n/g, "\\n");
const before = s.slice(0, startIdx);
const after = s.slice(endIdx + endTag.length);

s = before + replacement + after;
fs.writeFileSync(p, s);
console.log("Successfully refined Prefer Done For You section!");
