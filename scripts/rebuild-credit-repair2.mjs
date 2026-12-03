import fs from "fs";

const path = "src/content/dra-pages.ts";
let src = fs.readFileSync(path, "utf8");

// ---- robust extraction of the credit-repair html string ----
// Find the entry, then the html: ' opener, then the matching closing ',\n
const keyIdx = src.indexOf('"credit-repair"');
const htmlLabel = src.indexOf("html:", keyIdx);
const openQuote = src.indexOf("'", htmlLabel); // the opening ' of the string
// closing: ',\n    css:  (the pattern that ends every html string in this file)
const closePattern = "',\n    css:";
const closeIdx = src.indexOf(closePattern, openQuote + 1);

const before = src.slice(0, openQuote + 1);
const after = src.slice(closeIdx); // begins with ',\n    css:...
const oldHtmlRaw = src.slice(openQuote + 1, closeIdx); // escaped string body

// ---- preserve the existing footer markup (unescape to read) ----
const oldHtml = oldHtmlRaw
  .replace(/\\n/g, "\n")
  .replace(/\\'/g, "'")
  .replace(/\\\\/g, "\\");
const footerStart = oldHtml.indexOf("<footer");
const footerMarkup = oldHtml.slice(footerStart);

// ---- new scoped CSS ----
const css =
  ".diy2-page{--d2-navy:#0D1B2A;--d2-navy-light:#1B2E44;--d2-gold:#C69C46;--d2-gold-hover:#B08736;--d2-text:#1E293B;--d2-muted:#475569;--d2-border:#E2E8F0;--d2-canvas:#F8FAFC;--d2-white:#FFFFFF;background:var(--d2-canvas);color:var(--d2-text);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;line-height:1.6}" +
  ".diy2-container{max-width:1140px;margin:0 auto;padding:56px 24px}" +
  ".diy2-head{text-align:center;margin-bottom:40px}" +
  ".diy2-head h2{font-family:Georgia,'Times New Roman',serif;font-size:clamp(1.6rem,3vw,2.25rem);color:var(--d2-navy);margin:0 0 8px}" +
  ".diy2-head p{font-size:1.05rem;color:var(--d2-muted);margin:0}" +
  ".diy2-head p em{font-style:italic;color:var(--d2-navy);font-weight:600}" +
  ".diy2-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-bottom:32px}" +
  ".diy2-card{background:var(--d2-white);border-radius:12px;padding:30px 26px;border-top:4px solid var(--d2-gold);box-shadow:0 4px 20px rgba(13,27,42,.06);transition:transform .2s ease,box-shadow .2s ease}" +
  ".diy2-card:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(13,27,42,.1)}" +
  ".diy2-icon{width:48px;height:48px;background:rgba(198,156,70,.12);color:var(--d2-gold);border-radius:10px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;font-size:1.4rem}" +
  ".diy2-card h3{font-size:1.2rem;color:var(--d2-navy);margin:0 0 14px}" +
  ".diy2-card ul{list-style:none;margin:0;padding:0}" +
  ".diy2-card ul li{position:relative;padding-left:20px;margin-bottom:11px;color:var(--d2-muted);font-size:.96rem}" +
  ".diy2-card ul li::before{content:'\\2022';color:var(--d2-gold);font-weight:bold;font-size:1.2rem;position:absolute;left:0;top:-2px}" +
  ".diy2-banner{background:var(--d2-navy);color:#fff;border-radius:12px;padding:24px 32px;border:1px solid rgba(198,156,70,.4);display:flex;align-items:center;justify-content:space-between;gap:24px;box-shadow:0 8px 24px rgba(13,27,42,.12)}" +
  ".diy2-banner-text{font-size:.96rem;line-height:1.5}" +
  ".diy2-banner-text strong{color:var(--d2-gold)}" +
  ".diy2-btn-outline{display:inline-block;white-space:nowrap;padding:12px 22px;border:1.5px solid var(--d2-gold);color:var(--d2-gold);text-decoration:none;border-radius:8px;font-weight:600;font-size:.95rem;transition:all .2s ease}" +
  ".diy2-btn-outline:hover{background:var(--d2-gold);color:var(--d2-navy)}" +
  ".diy2-divider{border:0;height:1px;background:var(--d2-border);margin:0 auto;max-width:1140px}" +
  ".diy2-gs-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:32px;align-items:stretch}" +
  ".diy2-action{background:var(--d2-white);border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(13,27,42,.07);border:1px solid var(--d2-border);display:flex;flex-direction:column}" +
  ".diy2-book-head{background:var(--d2-navy);color:#fff;padding:22px 26px;border-bottom:3px solid var(--d2-gold)}" +
  ".diy2-book-head h3{font-family:Georgia,'Times New Roman',serif;font-size:1.4rem;margin:0 0 4px}" +
  ".diy2-book-head p{color:#CBD5E1;font-size:.95rem;margin:0}" +
  ".diy2-iframe-wrap{padding:16px;flex:1;min-height:560px;background:#fff}" +
  ".diy2-iframe-wrap iframe{width:100%;height:100%;min-height:540px;border:none}" +
  ".diy2-callback{padding:30px 26px;display:flex;flex-direction:column;justify-content:space-between;flex:1}" +
  ".diy2-callback h3{font-family:Georgia,'Times New Roman',serif;font-size:1.4rem;color:var(--d2-navy);margin:0 0 6px}" +
  ".diy2-callback-sub{color:var(--d2-muted);font-size:.95rem;margin:0 0 22px}" +
  ".diy2-form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}" +
  ".diy2-fg{margin-bottom:15px}" +
  ".diy2-fg label{display:block;font-size:.85rem;font-weight:600;color:var(--d2-navy);margin-bottom:6px}" +
  ".diy2-fg input{width:100%;padding:12px 14px;border:1px solid #CBD5E1;border-radius:8px;font-size:.95rem;color:var(--d2-text);transition:border-color .2s ease,box-shadow .2s ease;box-sizing:border-box}" +
  ".diy2-fg input:focus{outline:none;border-color:var(--d2-gold);box-shadow:0 0 0 3px rgba(198,156,70,.15)}" +
  ".diy2-check{display:flex;align-items:flex-start;gap:10px;margin:16px 0 22px;font-size:.85rem;color:var(--d2-muted);line-height:1.45}" +
  ".diy2-check input[type=checkbox]{margin-top:3px;accent-color:var(--d2-navy);width:16px;height:16px;cursor:pointer;flex-shrink:0}" +
  ".diy2-check a{color:var(--d2-navy);text-decoration:underline}" +
  ".diy2-btn-gold{width:100%;padding:15px 24px;background:var(--d2-gold);color:var(--d2-navy);border:none;border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;transition:background .2s ease,transform .1s ease}" +
  ".diy2-btn-gold:hover{background:var(--d2-gold-hover)}" +
  ".diy2-note{margin-top:16px;font-size:.78rem;color:#64748B;text-align:center;line-height:1.4}" +
  ".diy2-status{margin-top:14px;font-size:.9rem;text-align:center}" +
  ".diy2-status.diy2-ok{color:#15803d}" +
  ".diy2-status.diy2-err{color:#b91c1c}" +
  "@media(max-width:900px){.diy2-grid,.diy2-gs-grid{grid-template-columns:1fr}.diy2-banner{flex-direction:column;text-align:center}}" +
  "@media(max-width:520px){.diy2-form-row{grid-template-columns:1fr}}";

// ---- new body markup ----
const body =
  '<a class="skip-link" href="#main">Skip to content</a>\n' +
  '<main id="main" class="diy2-page">\n' +
  '<style>' + css + '</style>\n' +
  '<section class="diy2-container">\n' +
  '<div class="diy2-head"><h2>What\u2019s Included</h2><p>Tools, education, and support for <em>$77 per month</em>.</p></div>\n' +
  '<div class="diy2-grid">\n' +
  '<div class="diy2-card"><div class="diy2-icon">\uD83D\uDCCA</div><h3>Understand Your Reports</h3><ul><li>Three-bureau audit and analysis</li><li>Step-by-step credit education</li></ul></div>\n' +
  '<div class="diy2-card"><div class="diy2-icon">\u2709\uFE0F</div><h3>Prepare Your Disputes</h3><ul><li>Prewritten letter templates you send yourself</li><li>Templates for debt collectors and original creditors</li><li>Expedited inquiry removal and unlimited inquiries</li></ul></div>\n' +
  '<div class="diy2-card"><div class="diy2-icon">\uD83C\uDFA7</div><h3>Get Ongoing Support</h3><ul><li>24/7 client portal and customer service access</li><li>Personalized monthly updates</li></ul></div>\n' +
  '</div>\n' +
  '<div class="diy2-banner"><div class="diy2-banner-text"><strong>Required Credit Monitoring:</strong> Credit monitoring is required throughout the program and billed separately. IDIQ Credit Monitoring Service must be maintained continuously while participating in the DIY program.</div><a class="diy2-btn-outline" href="https://diy.downrightausomewealth.com/payment" target="_blank" rel="noopener">Get Started Now \u2192</a></div>\n' +
  '</section>\n' +
  '<hr class="diy2-divider" />\n' +
  '<section class="diy2-container" id="get-started">\n' +
  '<div class="diy2-head"><h2>Get Started</h2><p>Choose the way that works for you: book your kickoff call, or leave your information and we will reach out.</p></div>\n' +
  '<div class="diy2-gs-grid">\n' +
  '<div class="diy2-action"><div class="diy2-book-head"><h3>Schedule Your Kickoff Call</h3><p>Financial Blueprint Review \u2014 30 min</p></div><div class="diy2-iframe-wrap"><iframe src="https://draw.downrightausomewealth.com/widget/booking/KSyXDKzUZtOGVEZbXiGI" title="Schedule Your Kickoff Call" loading="lazy"></iframe></div></div>\n' +
  '<div class="diy2-action"><div class="diy2-callback"><div>\n' +
  '<h3>Request a Callback</h3><p class="diy2-callback-sub">Prefer we reach out to you? Leave your details and we will contact you about the kit.</p>\n' +
  '<form data-form-id="diy-callback" data-form-name="DIY Credit Repair Kit Callback" novalidate>\n' +
  '<div class="diy2-form-row"><div class="diy2-fg"><label for="d2-first">First Name *</label><input id="d2-first" name="first_name" type="text" required /></div><div class="diy2-fg"><label for="d2-last">Last Name *</label><input id="d2-last" name="last_name" type="text" required /></div></div>\n' +
  '<div class="diy2-fg"><label for="d2-email">Email *</label><input id="d2-email" name="email" type="email" required /></div>\n' +
  '<div class="diy2-fg"><label for="d2-phone">Phone *</label><input id="d2-phone" name="phone" type="tel" required /></div>\n' +
  '<div class="diy2-check"><input id="d2-consent" name="acknowledgment" type="checkbox" value="yes" required /><label for="d2-consent">I understand that Down Right Ausome Wealth will contact me about my request for the DIY Credit Repair Kit. See our <a href="/privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a>.</label></div>\n' +
  '<button id="diy-cb-submit" type="submit" class="diy2-btn-gold">Request My Kit \u2192</button>\n' +
  '<p id="diy-cb-status" class="diy2-status" hidden></p>\n' +
  '</form></div>\n' +
  '<p class="diy2-note">The DIY kit is self-guided. Credit-report changes and score results vary; no deletion, score increase, refund, or approval is guaranteed.</p>\n' +
  '</div></div>\n' +
  '</div>\n' +
  '</section>\n' +
  '</main>\n' +
  footerMarkup;

// ---- TS-safe escape (JSON.stringify style for single-quoted TS strings) ----
const escaped = body.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");

const newSrc = before + escaped + after;
fs.writeFileSync(path, newSrc);
console.log("WROTE", path, newSrc.length, "bytes");
console.log("new body length:", body.length);
console.log("footer preserved:", footerMarkup.slice(0, 60));
