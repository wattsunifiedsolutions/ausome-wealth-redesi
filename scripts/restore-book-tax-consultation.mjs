// Restore the dedicated /book-tax-consultation page: point it at the
// draw.downrightausomewealth.com booking widget (B5d5AOHO9HgFuGtiXQBC), drop the
// inline <script> (loaded from a React effect instead), and give the calendar
// card the site's navy/gold premium treatment.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "src/content/dra-pages.ts";
let src = readFileSync(FILE, "utf8");
const before = src;

const ENTRY = `"book-tax-consultation": {
    title: "Book a Tax Consultation | DRA Tax & Financial Solutions",
    html: '<a class="skip-link" href="#main">Skip to content</a>\\n<main id="main" class="tax-book"><section class="tax-book-hero"><div class="tax-book-wrap"><p class="tax-book-eyebrow"><span class="tax-book-orn" aria-hidden="true"><i></i>◆</span>Tax Consultation<span class="tax-book-orn" aria-hidden="true">◆<i></i></span></p><h1>Book a Tax Consultation</h1><p class="tax-book-lead">Choose a date and time to meet with Deneshia Renee about your tax preparation, prior-year filing, or tax questions. Times are shown in Eastern Time (Buford, GA).</p></div></section><section class="tax-book-section"><div class="tax-book-wrap"><div class="tax-book-card"><h2>Choose a date and time</h2><p class="tax-book-note">Select an available time below to reserve your tax consultation.</p><div class="tax-book-frame"><iframe src="https://draw.downrightausomewealth.com/widget/booking/B5d5AOHO9HgFuGtiXQBC" allow="payment" style="width: 100%;border:none;overflow: hidden;" scrolling="no" id="B5d5AOHO9HgFuGtiXQBC_1798073952840" title="Book a Tax Consultation calendar"></iframe></div></div><p class="tax-book-help">Need help booking? Call <a href="tel:+14705161141">470-516-1141</a> or email <a href="mailto:contact@downrightausomewealth.com">contact@downrightausomewealth.com</a>.</p></div></section><style>.tax-book{background:#f8f2e7;color:#0b1f35;font-family:Arial,sans-serif}.tax-book-wrap{max-width:1080px;margin:0 auto;padding:0 20px}.tax-book-hero{position:relative;background:#0b2340;color:#fffaf1;padding:clamp(48px,7vw,84px) 0 clamp(40px,6vw,62px);overflow:hidden;text-align:center}.tax-book-hero::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 62% 82% at 50% 0%,rgba(214,183,131,.20),rgba(214,183,131,0) 72%)}.tax-book-hero .tax-book-wrap{position:relative;z-index:1}.tax-book-eyebrow{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 16px;color:#e8c766;font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase}.tax-book-orn{display:inline-flex;align-items:center;gap:6px;font-size:8px;line-height:1;color:#c99a5c}.tax-book-orn i{display:block;width:clamp(18px,6vw,54px);height:1px;background:currentColor}.tax-book h1{color:#fffaf1!important;font-family:Georgia,"Playfair Display",serif;font-size:clamp(34px,4.6vw,56px);line-height:1.08;margin:0 0 16px;font-weight:400}.tax-book-lead{max-width:720px;margin:0 auto;color:#e8e2d6;font-size:clamp(15px,1.6vw,18px);line-height:1.65}.tax-book-section{padding:clamp(32px,5vw,56px) 0 clamp(48px,7vw,72px)}.tax-book-card{background:#fffdf8;border:1px solid #e3d7c2;border-top:3px solid #c99a5c;border-radius:10px;box-shadow:0 18px 40px rgba(10,31,68,.10),0 2px 6px rgba(10,31,68,.05);padding:clamp(18px,2.6vw,30px)}.tax-book h2{font-family:Georgia,serif;color:#0b2340;font-size:clamp(24px,2.8vw,34px);margin:0 0 8px;font-weight:400}.tax-book-note{margin:0 0 18px;color:#4a5568;line-height:1.55;font-size:15px}.tax-book-frame{width:100%;overflow:hidden;border-radius:6px;background:#ffffff}.tax-book-frame iframe{display:block;width:100%;min-height:700px;border:0;overflow:hidden;background:#ffffff}.tax-book-help{margin:20px 0 0;text-align:center;color:#4a5568;font-size:14px}.tax-book-help a{color:#0b2340;font-weight:700}@media(max-width:640px){.tax-book-hero{padding:40px 0 34px}.tax-book-section{padding:28px 0 48px}.tax-book-card{padding:18px 14px}.tax-book-frame iframe{min-height:640px}.tax-book-lead{font-size:16px}}</style></main>',
    css: "/styles.css",
  },`;

const START = '"book-tax-consultation": {';
const s = src.indexOf(START);
if (s === -1) throw new Error("book-tax-consultation entry not found");
const e = src.indexOf('\n  "book-a-consultation": {', s);
if (e === -1) throw new Error("entry end not found");
src = src.slice(0, s) + ENTRY + src.slice(e);

// Hero CTA on /tax-preparation → the dedicated booking page.
const HERO_OLD =
  '<p><a class="btn btn-gold" href="/book-a-consultation">Book a Tax Consultation</a></p>';
const HERO_NEW =
  '<p><a class="btn btn-gold" href="/book-tax-consultation">Book a Tax Consultation</a></p>';
if (!src.includes(HERO_OLD)) throw new Error("tax hero CTA not found");
src = src.replace(HERO_OLD, HERO_NEW);

if (src === before) {
  console.log("nothing changed");
  process.exit(0);
}
writeFileSync(FILE, src);
console.log("ok — restored /book-tax-consultation entry + repointed hero CTA");
