import fs from "node:fs";

const file = "src/content/dra-pages.ts";
const lines = fs.readFileSync(file, "utf8").split("\n");
const idx = 41;
let line = lines[idx];

const startMark = '<section class="services" id="services"';
const start = line.indexOf(startMark);
if (start < 0) throw new Error("services section not found");
const end = line.indexOf("</section>", start);
if (end < 0) throw new Error("section end not found");
const stop = end + "</section>".length;

const icon = (paths) =>
  '<span class="service-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' +
  paths +
  "</svg></span>";

const css = [
  "#main .services{padding:clamp(34px,3.4vw,52px) 20px!important}",
  "#main .services .services-cards{width:min(100%,1080px);margin:0 auto;display:block}",
  "#main .services .services-cards-heading{text-align:center;margin:0 auto 24px;max-width:820px}",
  '#main .services .services-cards-heading h2{margin:0;color:#00152f;font-family:"Noto Serif Display",Georgia,serif;font-weight:700;font-size:clamp(25px,3.4vw,42px);line-height:1.13;letter-spacing:-.025em}',
  "#main .services .services-cards-heading .service-gold-rule{display:block;width:72px;height:3px;background:#C6A25F;margin:14px auto 16px;border-radius:1px}",
  '#main .services .services-cards-heading p{margin:0 auto;max-width:560px;color:#424a57;font-family:"Raleway",Arial,sans-serif;font-weight:500;font-size:clamp(14px,1.1vw,16px);line-height:1.55}',
  "#main .services .services-cards-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;gap:clamp(9px,4.5vw,25px)}",
  "#main .services .service-card{position:relative;display:block;min-width:0;text-align:center;padding:20px 16px 17px;background:#fff!important;border:1px solid #e5ded1!important;border-radius:5px!important;box-shadow:none!important;color:#424a57;text-decoration:none;transition:transform .2s ease,box-shadow .2s ease}",
  "#main .services .service-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(7,23,41,.10)!important}",
  "#main .services .service-card:focus-visible{outline:2px solid #aa9369;outline-offset:4px}",
  "#main .services .service-card-icon{display:grid;place-items:center;width:39px;margin:0 auto 9px;color:#846a34}",
  "#main .services .service-card-icon svg{display:block;width:88%;height:auto}",
  '#main .services .service-card h3{margin:0 0 10px;color:#0b1928;font-family:"Noto Serif Display",Georgia,serif;font-weight:700;font-size:clamp(20px,4.65vw,31px);line-height:1.12;letter-spacing:-.035em}',
  '#main .services .service-card p{margin:0 auto;max-width:21ch;color:#424a57;font-family:"Raleway",Arial,sans-serif;font-weight:500;font-size:15px;line-height:1.5;overflow-wrap:anywhere}',
  '#main .services .service-card .service-cta{display:inline-block;margin:12px auto 0;color:#775c25;font-family:"Raleway",Arial,sans-serif;font-size:15px;font-weight:800;line-height:1.6;text-decoration:underline;text-decoration-color:#aa9369;text-decoration-thickness:2px;text-underline-offset:4px}',
  "@media(max-width:699px){#main .services{padding:28px 16px 32px!important}#main .services .services-cards-heading{margin-bottom:18px}#main .services .services-cards-grid{grid-template-columns:1fr;gap:14px}#main .services .service-card{padding:18px 16px 16px}#main .services .service-card h3{font-size:22px}#main .services .service-card p{font-size:14.5px;max-width:34ch}}",
].join("");

const section =
  '<section class="services" id="services" aria-labelledby="services-heading"><div class="services-cards"><div class="services-cards-heading"><h2 id="services-heading">What Are You Working Toward?</h2><span class="service-gold-rule" aria-hidden="true"></span><p>Personalized tax, credit, and financial solutions to help you build stability, create opportunity, and reach your next level.</p></div><div class="services-cards-grid">' +
  '<a class="service-card" href="/tax-preparation">' +
  icon('<path d="M5 2h10l4 4v16H5z"/><path d="M14 2v5h5M8 11h8M8 15h6"/>') +
  "<h3>Tax Preparation</h3><p>Accurate filing, strategic planning, and year round support.</p></a>" +
  '<a class="service-card" href="/credit-repair">' +
  icon('<path d="M3 17a9 9 0 1 1 18 0M6.5 15l-1.2-1M12 17l4.4-5.6M17.5 15l1.2-1"/>') +
  "<h3>Credit Repair</h3><p>Restoration, credit building, and guidance to help you reach your goals.</p></a>" +
  '<a class="service-card" href="https://waitlist.downrightausomewealth.com/" target="_blank" rel="noopener">' +
  icon('<path d="M8 2v4M16 2v4M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="m9 15 2 2 4-4"/>') +
  '<h3>2027 Tax Season VIP Waitlist</h3><p>Get on the list for tax season updates and early enrollment information.</p><span class="service-cta">Join the VIP Waitlist</span></a>' +
  "</div></div><style>" +
  css +
  "</style></section>";

line = line.slice(0, start) + section + line.slice(stop);
lines[idx] = line;
fs.writeFileSync(file, lines.join("\n"));
console.log("replaced", stop - start, "chars with", section.length);
