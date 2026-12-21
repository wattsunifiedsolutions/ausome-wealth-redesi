import fs from "fs";

const filePath = "src/content/dra-pages.ts";
let content = fs.readFileSync(filePath, "utf8");

// Target delimiters
const styleStartMarker = "<style>.gcr-guided-section";
const secStartMarker = '<section class="dcf-guided gcr-guided-section" id="guided-credit-repair">';
const secEndMarker = "\n\n<section class=\"dcf-faq\" id=\"credit-faq\">";

const styleStart = content.indexOf(styleStartMarker);
if (styleStart === -1) throw new Error("Could not find styleStartMarker");

const secStart = content.indexOf(secStartMarker, styleStart);
if (secStart === -1) throw new Error("Could not find secStartMarker");

const secEnd = content.indexOf(secEndMarker, secStart);
if (secEnd === -1) throw new Error("Could not find secEndMarker");

console.log("Replacing region from", styleStart, "to", secEnd);

// SVG for Corner Flourish in warm gold on ivory
const cornerSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none'%3E%3Cpath d='M6 94 L6 28 C6 16 16 6 28 6 L94 6' stroke='%23C8A563' stroke-width='1.2' stroke-linecap='round'/%3E%3Cpath d='M11 72 C11 40 26 22 52 14 C68 8 82 8 92 8' stroke='%23D8B474' stroke-width='0.9' opacity='0.7'/%3E%3Cpath d='M38 38 C30 28 22 30 20 38 C18 46 30 52 38 44 C46 36 40 22 30 20 C16 18 10 34 16 48 C22 62 40 64 52 54 C62 44 60 26 46 20' stroke='%23C8A563' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M24 12 C28 18 32 22 30 28 C26 24 22 20 18 16 Z' fill='%23C8A563' opacity='0.85'/%3E%3Cpath d='M12 24 C18 28 22 32 28 30 C24 26 20 22 16 18 Z' fill='%23C8A563' opacity='0.85'/%3E%3Ccircle cx='8' cy='8' r='2.2' fill='%23C8A563'/%3E%3Ccircle cx='18' cy='18' r='1.4' fill='%23D8B474'/%3E%3Ccircle cx='28' cy='28' r='1.2' fill='%23C8A563'/%3E%3C/svg%3E`;

const newBlock = `<style>
.gcr-guided-section {
  position: relative;
  background: radial-gradient(circle at 82% 28%, rgba(214, 183, 131, 0.16) 0%, rgba(214, 183, 131, 0.04) 45%, transparent 70%),
              radial-gradient(circle at 10% 85%, rgba(214, 183, 131, 0.07) 0%, transparent 55%),
              #0D223A !important;
  color: #FFFFFF !important;
  padding: clamp(64px, 7.5vw, 108px) 0 !important;
  overflow: hidden !important;
  isolation: isolate;
  border-top: 1px solid rgba(214, 183, 131, 0.22);
  border-bottom: 1px solid rgba(214, 183, 131, 0.22);
}
.gcr-arcs-wrap {
  position: absolute;
  pointer-events: none;
  z-index: 0;
}
.gcr-arcs-wrap--tr {
  top: -120px;
  right: -90px;
  width: 680px;
  height: 680px;
  opacity: 0.85;
}
.gcr-arcs-wrap--bl {
  bottom: -110px;
  left: -90px;
  width: 520px;
  height: 520px;
  opacity: 0.7;
}
.gcr-arcs {
  width: 100%;
  height: 100%;
  display: block;
}
.gcr-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 56px);
  position: relative;
  z-index: 2;
}
.gcr-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.14fr) minmax(0, 0.86fr);
  gap: clamp(36px, 5vw, 72px);
  align-items: center;
}
.gcr-copy-col {
  min-width: 0;
}
.gcr-pill-badge {
  display: inline-flex;
  align-items: center;
  border: 1px solid rgba(214, 183, 131, 0.55);
  border-radius: 999px;
  background: rgba(214, 183, 131, 0.07);
  color: #D6B783 !important;
  font-family: Montserrat, Arial, sans-serif;
  font-size: clamp(11px, 0.85vw, 12.5px);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 8px 22px;
  margin-bottom: clamp(18px, 2.2vw, 26px);
  line-height: 1;
}
.gcr-headline {
  font-family: Cormorant Garamond, Georgia, serif;
  font-size: clamp(32px, 3.8vw, 52px) !important;
  font-weight: 700 !important;
  line-height: 1.14 !important;
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
  margin: 0 0 clamp(16px, 1.8vw, 22px) !important;
  letter-spacing: -0.02em;
}
.gcr-headline-gold {
  display: block;
  font-style: italic !important;
  color: #E5C07B !important;
  -webkit-text-fill-color: #E5C07B !important;
  font-weight: 600 !important;
  margin-top: 4px;
}
.gcr-subcopy {
  font-family: Montserrat, Arial, sans-serif;
  font-size: clamp(15px, 1.1vw, 17px) !important;
  line-height: 1.6 !important;
  color: #B8C8D9 !important;
  margin: 0 0 clamp(24px, 2.8vw, 32px) !important;
  max-width: 530px;
}
.gcr-price-block {
  margin-bottom: clamp(22px, 2.6vw, 30px);
}
.gcr-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.gcr-amount {
  font-family: Cormorant Garamond, Georgia, serif;
  font-size: clamp(48px, 4.4vw, 62px);
  font-weight: 700;
  color: #E5C07B !important;
  -webkit-text-fill-color: #E5C07B !important;
  line-height: 1;
  letter-spacing: -0.02em;
}
.gcr-period {
  font-family: Montserrat, Arial, sans-serif;
  font-size: clamp(18px, 1.3vw, 22px);
  font-weight: 600;
  color: #D6B783 !important;
}
.gcr-terms {
  font-family: Montserrat, Arial, sans-serif;
  font-size: 13.5px !important;
  color: #8296AB !important;
  margin: 8px 0 0 !important;
}
.gcr-cta-wrap {
  margin-bottom: clamp(24px, 3vw, 34px);
}
.gcr-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: linear-gradient(180deg, #ECCB8A, #D1A456) !important;
  color: #0D223A !important;
  -webkit-text-fill-color: #0D223A !important;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 16px !important;
  font-weight: 700 !important;
  letter-spacing: 0.02em;
  text-decoration: none !important;
  border-radius: 999px !important;
  padding: 15px 36px !important;
  border: 1px solid #F5DEB0 !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.32);
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
}
.gcr-btn:hover {
  filter: brightness(1.06);
  transform: translateY(-2px);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.38);
}
.gcr-btn:focus-visible {
  outline: 2px solid #E5C07B;
  outline-offset: 3px;
}
.gcr-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
  font-size: 17px;
  line-height: 1;
}
.gcr-btn:hover .gcr-arrow {
  transform: translateX(3px);
}
.gcr-trust-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  font-family: Montserrat, Arial, sans-serif;
  font-size: clamp(12.5px, 0.92vw, 14px);
  color: #9FB2C6;
}
.gcr-trust-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.gcr-check {
  color: #E5C07B;
  font-weight: 700;
}
.gcr-trust-dot {
  color: #4D647C;
}

/* Right Column: Warm Ivory Card */
.gcr-card-col {
  min-width: 0;
}
.gcr-ivory-card {
  position: relative;
  background: #FAF6EF !important;
  border: 1px solid #D1B174 !important;
  border-radius: 20px !important;
  padding: clamp(28px, 3.2vw, 42px) !important;
  box-shadow: 0 24px 54px rgba(4, 14, 26, 0.45) !important;
  color: #1E2E42 !important;
}
.gcr-card-frame {
  position: absolute;
  inset: 11px;
  border: 1px solid rgba(209, 177, 116, 0.55);
  border-radius: 14px;
  pointer-events: none;
}
.gcr-corner {
  position: absolute;
  width: clamp(38px, 3.5vw, 50px);
  height: clamp(38px, 3.5vw, 50px);
  background: url("${cornerSvg}") center / contain no-repeat;
  opacity: 0.95;
  pointer-events: none;
}
.gcr-corner--tl {
  top: 6px;
  left: 6px;
}
.gcr-corner--tr {
  top: 6px;
  right: 6px;
  transform: scaleX(-1);
}
.gcr-corner--bl {
  bottom: 6px;
  left: 6px;
  transform: scaleY(-1);
}
.gcr-corner--br {
  bottom: 6px;
  right: 6px;
  transform: scale(-1);
}
.gcr-card-content {
  position: relative;
  z-index: 1;
}
.gcr-card-title {
  font-family: Cormorant Garamond, Georgia, serif;
  font-size: clamp(22px, 2vw, 26px) !important;
  font-weight: 700 !important;
  line-height: 1.2 !important;
  color: #0D223A !important;
  -webkit-text-fill-color: #0D223A !important;
  margin: 0 0 clamp(14px, 1.5vw, 18px) !important;
}
.gcr-card-subtitle {
  font-family: Cormorant Garamond, Georgia, serif;
  font-size: clamp(20px, 1.8vw, 23px) !important;
  font-weight: 700 !important;
  line-height: 1.2 !important;
  color: #0D223A !important;
  -webkit-text-fill-color: #0D223A !important;
  margin: 0 0 clamp(12px, 1.4vw, 16px) !important;
}
.gcr-card-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: clamp(10px, 1.1vw, 13px);
}
.gcr-card-list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-family: Montserrat, Arial, sans-serif;
  font-size: clamp(14px, 1.05vw, 15px);
  line-height: 1.42;
  color: #1A2D44;
}
.gcr-list-check {
  width: 16px;
  height: 16px;
  flex: none;
  margin-top: 2.5px;
}
.gcr-card-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: clamp(18px, 2vw, 24px) 0;
}
.gcr-divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(205, 176, 123, 0.45) 15%, rgba(205, 176, 123, 0.45) 85%, transparent);
}
.gcr-diamond {
  color: #C8A563;
  font-size: 13px;
  line-height: 1;
  flex: none;
}
.gcr-card-footer {
  margin: clamp(18px, 2vw, 24px) 0 0 !important;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 12.5px !important;
  line-height: 1.5 !important;
  color: #718193 !important;
}

@media (max-width: 860px) {
  .gcr-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .gcr-subcopy {
    max-width: none;
  }
  .gcr-btn {
    width: 100%;
    max-width: 380px;
  }
}
@media (max-width: 540px) {
  .gcr-guided-section {
    padding: 48px 0 !important;
  }
  .gcr-btn {
    max-width: none;
  }
  .gcr-trust-strip {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .gcr-trust-dot {
    display: none;
  }
  .gcr-ivory-card {
    padding: 24px 18px !important;
  }
  .gcr-card-frame {
    inset: 8px;
  }
  .gcr-corner {
    width: 32px;
    height: 32px;
  }
}
</style>
<section class="dcf-guided gcr-guided-section" id="guided-credit-repair">
  <div class="gcr-arcs-wrap gcr-arcs-wrap--tr" aria-hidden="true">
    <svg class="gcr-arcs" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="580" cy="20" r="140" stroke="rgba(214,183,131,0.22)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="210" stroke="rgba(214,183,131,0.20)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="280" stroke="rgba(214,183,131,0.18)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="350" stroke="rgba(214,183,131,0.16)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="420" stroke="rgba(214,183,131,0.14)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="490" stroke="rgba(214,183,131,0.12)" stroke-width="1.2"/>
      <circle cx="580" cy="20" r="560" stroke="rgba(214,183,131,0.10)" stroke-width="1.2"/>
    </svg>
  </div>
  <div class="gcr-arcs-wrap gcr-arcs-wrap--bl" aria-hidden="true">
    <svg class="gcr-arcs" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="480" r="120" stroke="rgba(214,183,131,0.22)" stroke-width="1.2"/>
      <circle cx="20" cy="480" r="180" stroke="rgba(214,183,131,0.20)" stroke-width="1.2"/>
      <circle cx="20" cy="480" r="240" stroke="rgba(214,183,131,0.18)" stroke-width="1.2"/>
      <circle cx="20" cy="480" r="300" stroke="rgba(214,183,131,0.15)" stroke-width="1.2"/>
      <circle cx="20" cy="480" r="360" stroke="rgba(214,183,131,0.12)" stroke-width="1.2"/>
      <circle cx="20" cy="480" r="420" stroke="rgba(214,183,131,0.10)" stroke-width="1.2"/>
    </svg>
  </div>

  <div class="gcr-container">
    <div class="gcr-grid">
      <!-- Left Column -->
      <div class="gcr-copy-col">
        <div class="gcr-pill-badge">GUIDED CREDIT REPAIR • MOST FLEXIBLE</div>
        <h2 class="gcr-headline">We review your reports and prepare the letters. <em class="gcr-headline-gold">You mail them.</em></h2>
        <p class="gcr-subcopy">Take the first step on your credit repair journey. Get expert report review and prepared dispute letters—without the full-service price.</p>
        <div class="gcr-price-block">
          <div class="gcr-price-row">
            <span class="gcr-amount">$77</span>
            <span class="gcr-period">/ month</span>
          </div>
          <p class="gcr-terms">Cancel anytime • Written agreement required</p>
        </div>
        <div class="gcr-cta-wrap">
          <a class="gcr-btn" href="#credit-consultation">Start My Credit Repair <span class="gcr-arrow" aria-hidden="true">→</span></a>
        </div>
        <div class="gcr-trust-strip">
          <span class="gcr-trust-item"><span class="gcr-check" aria-hidden="true">✓</span> 3-Bureau Review</span>
          <span class="gcr-trust-dot" aria-hidden="true">•</span>
          <span class="gcr-trust-item"><span class="gcr-check" aria-hidden="true">✓</span> Private Client Portal</span>
          <span class="gcr-trust-dot" aria-hidden="true">•</span>
          <span class="gcr-trust-item"><span class="gcr-check" aria-hidden="true">✓</span> Step-by-Step Guidance</span>
        </div>
      </div>

      <!-- Right Column -->
      <div class="gcr-card-col">
        <div class="gcr-ivory-card">
          <div class="gcr-card-frame" aria-hidden="true">
            <div class="gcr-corner gcr-corner--tl"></div>
            <div class="gcr-corner gcr-corner--tr"></div>
            <div class="gcr-corner gcr-corner--bl"></div>
            <div class="gcr-corner gcr-corner--br"></div>
          </div>
          <div class="gcr-card-content">
            <h3 class="gcr-card-title">What you get for $77/month</h3>
            <ul class="gcr-card-list">
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Credit report review</span>
              </li>
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Help identifying inaccurate or incomplete entries</span>
              </li>
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Dispute letters prepared for you</span>
              </li>
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Portal access to download prepared letters</span>
              </li>
            </ul>

            <div class="gcr-card-divider" aria-hidden="true">
              <span class="gcr-divider-line"></span>
              <span class="gcr-diamond">✦</span>
              <span class="gcr-divider-line"></span>
            </div>

            <h4 class="gcr-card-subtitle">What you do</h4>
            <ul class="gcr-card-list">
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Set up credit monitoring using DRA’s instructions</span>
              </li>
              <li>
                <svg class="gcr-list-check" viewBox="0 0 16 16" fill="none" stroke="#C8A563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>
                <span>Download, print, sign, and mail prepared letters</span>
              </li>
            </ul>

            <p class="gcr-card-footer">Monthly support focused on document preparation. Credit monitoring billed separately.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

const updated = content.substring(0, styleStart) + newBlock + content.substring(secEnd);
fs.writeFileSync(filePath, updated, "utf8");
console.log("Successfully updated src/content/dra-pages.ts");
